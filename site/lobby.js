import {Matrix, parameters, unique} from './matrix.js';

const $ = id => document.getElementById(id);
const names = {small:'Малая', medium:'Средняя', big:'Большая'};
const games = new Map(), pending = new Set(), completed = new Set();
const ageLimit = 48 * 60 * 60 * 1000;
let client, context, me, active, iframe, waiting, recovering = false, noStorage = false;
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
  if (c.action === 'create') {
    if (typeof c.seed !== 'string' || !/^[a-f0-9]{32}$/.test(c.seed) ||
        !['small','medium','big'].includes(c.size) || !['slay','generic'].includes(c.rules) ||
        !Number.isSafeInteger(e.origin_server_ts)) return;
    games.set(e.event_id, {id:e.event_id, players:[e.sender], time:e.origin_server_ts,
      seed:c.seed, size:c.size, rules:c.rules, turns:[]});
    if (e.sender === me && waiting === c.seed) waiting = e.event_id;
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
  if (recovering) {
    recovering = false;
    announce(noStorage ? 'Браузер блокирует сохранение токена.' : '', noStorage);
  }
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
  for (const game of Array.from(games.values()).reverse()) {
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

function reset(message = '') {
  client?.close();
  client = null; me = null; waiting = null; recovering = false; noStorage = false;
  games.clear(); completed.clear(); pending.clear();
  if (iframe && active) closeGame();
  try { localStorage.removeItem(context.key); } catch {}
  $('token').value = '';
  $('connect').disabled = false;
  $('login').hidden = false;
  $('lobby').hidden = $('leave').hidden = true;
  announce(message, !!message);
}

async function login(secret) {
  if (!secret || !context?.room) return;
  client?.close();
  $('token').value = '';
  $('connect').disabled = true;
  announce('Подключение…');
  const current = client = new Matrix(context, secret, {
    invalid:message => reset(message || 'Токен недействителен. Войдите снова.'),
    authenticated:account => {
      me = account;
      $('account').textContent = account;
      $('login').hidden = true;
      $('leave').hidden = false;
    },
    encrypted:() => {
      if (active) closeGame();
      $('lobby').hidden = true;
      announce('В этой комнате включено шифрование. Доступна игра на одном устройстве.');
    },
    noStorage:() => { noStorage = true; },
    received:receive,
    offline:() => { recovering = true; announce('Нет связи. Переподключение…', true); }
  });
  try {
    await current.start();
    if (current !== client) return;
    $('lobby').hidden = false;
    announce(noStorage ? 'Браузер блокирует сохранение токена.' : '', noStorage);
    render();
  } catch (e) {
    if (current !== client || current.locked) return;
    current.close();
    client = null;
    $('login').hidden = false;
    $('connect').disabled = false;
    announce(e.message, true);
  }
}

$('leave').onclick = () => reset();
$('solo').onclick = () => mount(null);
$('auth').onsubmit = e => { e.preventDefault(); login($('token').value.trim()); };
$('new').onsubmit = e => { e.preventDefault(); act(null, 'create'); };
window.addEventListener('hashchange', () => location.reload());
setInterval(() => { if (!iframe && client) render(); }, 60000);

try {
  context = parameters();
  if (context.room) {
    $('login').hidden = false;
    $('expected').textContent = context.user || context.room;
    let secret;
    try { secret = localStorage.getItem(context.key); } catch {}
    if (secret) login(secret);
  } else {
    announce('Для сетевой партии откройте Slopiyoy в комнате Element.');
  }
} catch (e) { announce(e.message, true); }
