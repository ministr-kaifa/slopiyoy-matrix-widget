import {Matrix, parameters, unique, ageLimit, invitation} from './matrix.js';

const $ = id => document.getElementById(id);
const names = {small:'Малая', medium:'Средняя', big:'Большая'};
const games = new Map(), pending = new Set(), completed = new Set();
let client, context, me, active, iframe, waiting;
const status = $('status');
const statusParent = status.parentNode;
function announce(text, error = false) {
  status.textContent = text;
  status.classList.toggle('error', error);
}

function closeGame() {
  active = null;
  iframe = null;
  $('game').replaceChildren();
  $('game').hidden = true;
  document.body.classList.remove('playing');
  statusParent.insertBefore(status, $('solo'));
  render();
}

function mount(id) {
  if (iframe) closeGame();
  active = id;
  const frame = iframe = document.createElement('iframe');
  frame.title = 'Slopiyoy';
  frame.referrerPolicy = 'no-referrer';
  frame.src = id ? './game.html?match' : './game.html?solo';
  frame.onload = () => {
    if (frame !== iframe) return;
    const engine = frame.contentWindow.Slopiyoy;
    if (!engine) { closeGame(); announce('Не удалось загрузить карту.', true); return; }
    if (!id) { engine.enterSolo(closeGame); return; }
    engine.enterMatch(games.get(id), me, {
      exit:closeGame,
      send:content => client.send(content),
      finish:() => completed.add(id)
    });
  };
  $('game').replaceChildren(frame);
  $('game').hidden = false;
  document.body.classList.add('playing');
  document.body.append(status);
  announce('');
  frame.focus();
}

function accept(e) {
  const c = e.content;
  if (!c || typeof c !== 'object') return;
  if (c.action === 'create' || c.action === 'offer') {
    const source = c.action === 'offer' ? e.original : e;
    if (!source || !invitation(c) || games.has(source.event_id)) return;
    games.set(source.event_id, {id:source.event_id, players:[source.sender], time:source.origin_server_ts,
      seed:c.seed, size:c.size, rules:c.rules, turns:[]});
    if (source.sender === me && waiting === c.seed) waiting = source.event_id;
    return;
  }
  const game = games.get(c.game);
  if (!game || game.resigned || game.cancelled) return;
  if (!game.join) {
    if (c.action === 'cancel' && e.sender === game.players[0]) {
      game.cancelled = true;
      if (waiting === game.id) waiting = null;
    }
    if (c.action === 'join' && e.sender !== game.players[0] &&
        Number.isSafeInteger(e.origin_server_ts) && e.origin_server_ts - game.time < ageLimit) {
      game.players.push(e.sender);
      game.join = e.event_id;
    }
    return;
  }
  if (!game.players.includes(e.sender)) return;
  if (c.action === 'resign') game.resigned = e.sender;
  if (c.action === 'turn' && typeof c.prev === 'string' && Array.isArray(c.moves) && c.moves.length <= 1024) {
    game.turns.push(e);
  }
}

function receive(events) {
  $('older').hidden = !client?.older;
  $('find').hidden = !client?.missingKeys || !client?.session?.encrypted;
  if (!events.length) return;
  for (const event of events) accept(event);
  const match = games.get(waiting);
  if (match?.join) {
    waiting = null;
    if (!match.players.includes(me)) announce('К этой партии уже присоединились.');
    else if (!iframe && !match.resigned) mount(match.id);
  }
  if (active) iframe?.contentWindow.Slopiyoy?.updateMatch(games.get(active));
  render();
}

function cell(row, label, detail) {
  const td = row.insertCell();
  td.textContent = label;
  if (detail) {
    const line = document.createElement('small');
    line.textContent = detail;
    td.append(line);
  }
  return td;
}

function render() {
  const rows = $('rows');
  rows.replaceChildren();
  let mine = false;
  for (const game of Array.from(games.values()).sort((a,b) => b.time - a.time)) {
    const participant = game.players.includes(me);
    if (game.cancelled || game.resigned || completed.has(game.id) ||
        (game.join ? !participant : Date.now() - game.time > ageLimit)) continue;
    if (!game.join && participant) { mine = true; waiting ||= game.id; }
    const row = rows.insertRow();
    const opponent = game.players.find(p => p !== me);
    const who = game.join ? opponent : game.players[0];
    const label = game.join ? 'Идёт партия' : participant ? 'Ждём соперника' : 'Ждёт игрока';
    const name = cell(row, who, label);
    name.title = who;
    cell(row, names[game.size], game.rules === 'slay' ? 'Slay' : 'Обычные');
    const control = document.createElement('button');
    control.textContent = game.join ? 'Продолжить' : participant ? 'Отменить' : 'Войти';
    control.classList.toggle('primary', !participant);
    control.disabled = pending.has(game.id);
    control.onclick = () => game.join ? mount(game.id) : act(game, participant ? 'cancel' : 'join');
    row.insertCell().append(control);
  }
  $('create').disabled = mine || pending.has('create');
  $('games').hidden = !rows.children.length;
  $('empty').hidden = !!rows.children.length;
}

async function act(game, action) {
  const key = game?.id || 'create';
  if (pending.has(key) || !client) return;
  const target = client;
  pending.add(key);
  const content = game ? {action, game:key} : {action, seed:unique(), size:$('size').value, rules:$('rules').value};
  if (action !== 'cancel') waiting = game?.id || content.seed;
  render();
  try {
    const eventId = await target.send(content);
    if (target !== client) return;
    for (let i=0; i<80 && target === client && !target.seen.has(eventId); i++)
      await new Promise(resolve => setTimeout(resolve, 125));
    if (target === client && !target.seen.has(eventId)) announce('Matrix принял действие. Ожидаю синхронизации.');
  } catch (e) {
    if (target === client) {
      if (action !== 'cancel') waiting = null;
      announce(e.message, true);
    }
  } finally {
    if (target === client) { pending.delete(key); render(); }
  }
}

// A new Matrix device cannot decrypt invitations sent before it had keys.
// Ask only if history actually contains undecryptable events. The creator
// can re-advertise their own open lobby, never previous turns or chat.
async function findGames(current, auto = false) {
  if (!current?.session?.encrypted || !current.missingKeys || current !== client) return;
  const now = Date.now();
  if (auto && (games.size || current.searches.size)) return;
  if (now - (current.lastSearch || 0) < 15000) return;
  current.lastSearch = now;
  const find = $('find');
  find.disabled = true;
  try { await current.send({action:'find'}); }
  catch (e) { if (!auto && current === client) announce(e.message, true); }
  finally {
    setTimeout(() => { if (client === current) find.disabled = false; }, 15000);
  }
}

function answerSearch(current, query) {
  if (current !== client || !current.session?.encrypted) return;
  const now = Date.now();
  const game = Array.from(games.values()).find(g => g.players[0] === me && !g.join && !g.cancelled &&
    !g.resigned && !pending.has(g.id) && now - g.time < ageLimit);
  if (!game || now - (current.lastOffer || 0) < 5000) return;
  current.lastOffer = now;
  const {id, seed, size, rules} = game;
  current.send({action:'offer', query, game:id, seed, size, rules}).catch(() => {});
}

function reset(message = '') {
  const prior = client;
  client = null; me = null; waiting = null;
  prior?.close();
  games.clear(); completed.clear(); pending.clear();
  if (iframe && active) closeGame();
  $('signout').close();
  $('account').textContent = '';
  $('connect').disabled = $('find').disabled = false;
  $('login').hidden = false;
  $('lobby').hidden = $('actions').hidden = true;
  announce(message, !!message);
}

async function login() {
  if (client || !context?.room) return;
  $('connect').disabled = true;
  announce('Подключение…');
  const current = client = new Matrix(context, {
    invalid:error => { if (client === current) reset(error?.message); },
    search:query => answerSearch(current, query),
    authenticated:account => {
      me = account;
      $('account').textContent = account;
      $('login').hidden = true;
      $('actions').hidden = false;
      announce('Загрузка партий…');
    },
    received:receive
  });
  try {
    await current.start();
    if (current !== client) return;
    $('lobby').hidden = false;
    announce('');
    render();
    void findGames(current, true);
  } catch (e) {
    if (current !== client) return;
    reset(e instanceof TypeError ? 'Не удалось подключиться к Matrix.' : e.message);
  }
}

async function withSession(button, action) {
  const current = client;
  if (!current?.session || button.disabled) return;
  button.disabled = true;
  try { await action(current); }
  catch (e) { if (!client || client === current) announce(e.message, true); }
  finally { button.disabled = false; }
}

$('find').onclick = () => findGames(client);
$('older').onclick = () => withSession($('older'), current => current.history());
$('verify').onclick = () => withSession($('verify'), current => current.session.verify());
$('leave').onclick = () => $('signout').showModal();
$('stay').onclick = () => $('signout').close();
$('confirm').onclick = () => withSession($('confirm'), async current => {
  $('signout').close();
  await current.session.logout();
  if (!client || client === current) reset();
});
$('solo').onclick = () => mount(null);
$('connect').onclick = login;
$('new').onsubmit = e => { e.preventDefault(); act(null, 'create'); };
window.addEventListener('hashchange', () => location.reload());
setInterval(() => { if (!iframe && client) render(); }, 60000);

try {
  context = parameters();
  if (context.room) {
    $('expected').textContent = context.user || context.room;
    login();
  } else {
    announce('Для сетевой партии откройте Slopiyoy в комнате Element.');
  }
} catch (e) { announce(e.message, true); }
