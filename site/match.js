'use strict';

// Only the parent handles Matrix. No credentials enter the game or its saved drafts.
// A move is either ['b', capital, cell, item] or ['m', from, to]. Re-run the
// original rules instead of accepting board state or balances from the network.
function canAct() {
  return !!online && S && !busy && !over && !online.applying && !online.sending && S.turn === online.seat;
}

function showMatchStatus() {
  const mine = canAct();
  $('end').disabled = $('end').disabled || !mine;
  $('undo').disabled = $('undo').disabled || !mine;
  $('end').textContent = online.sending ? 'Отправка…' : 'Конец хода →';
  $('resign').disabled = over || online.sending;
  for (const button of $('shop').children) button.disabled ||= !mine;
  if (!selected || !mine) {
    $('economy').textContent = over ? 'Партия завершена' : online.sending ? 'Отправка…' :
      mine ? 'Ваш ход' : 'Ход ' + online.players[S.turn].split(':')[0];
  }
}

function saveDraft() {
  if (!online || online.applying || !online.head) return;
  try {
    if (online.draft.length && !over) {
      localStorage.setItem(online.key, JSON.stringify({prev:online.head, moves:online.draft}));
    } else {
      localStorage.removeItem(online.key);
    }
  } catch { /* The full committed game is always available from the room. */ }
}

function playMoves(moves, record = false) {
  if (!Array.isArray(moves) || moves.length > 1024) return false;
  for (const a of moves) {
    if (!Array.isArray(a) || !a.every(x => typeof x === 'string' && x.length <= 16)) return false;
    const [kind, from, to, type] = a;
    const target = board.get(to);
    if (!target) return false;
    if (kind === 'b' && a.length === 4) {
      const province = byTile.get(from);
      if (province?.capital !== from || province.owner !== S.turn ||
          !ITEMS.some(entry => entry[0] === type) || !build(province, target, type, record)) return false;
    } else if (kind === 'm' && a.length === 3) {
      const soldier = board.get(from);
      if (!soldier?.unit || soldier.owner !== S.turn || !move(soldier, target, record)) return false;
    } else return false;
  }
  return true;
}

function applyTurn(e) {
  const c = e.content;
  if (over || c.prev !== online.head || e.sender !== online.players[S.turn]) return;
  const before = snapshot(), savedHistory = history;
  online.applying = true;
  try {
    if (online.draft.length) restore(online.base);
    if (!playMoves(c.moves)) throw Error('illegal move');
    history = [];
    selected = unit = tool = null;
    if (!outcome()) {
      const next = 1 - S.turn;
      if (next === 0) { S.round++; spread(); }
      beginTurn(next);
      outcome();
    }
    online.head = e.event_id;
    online.base = snapshot();
    online.draft = [];
    online.sending = false;
  } catch {
    // All or nothing: a single illegal action invalidates the entire room event.
    restore(before);
    history = savedHistory;
  } finally { online.applying = false; }
  saveDraft();
}

function updateMatch(match) {
  if (!online || match.id !== online.id) return;
  for (; online.index < match.turns.length; online.index++) applyTurn(match.turns[online.index]);
  if (match.resigned && !over) {
    if (online.draft.length) restore(online.base);
    online.draft = []; history = [];
    over = S.finished = true;
    online.sending = false;
    $('forfeit').close(); $('matchMenu').close();
    showResult(1 - online.players.indexOf(match.resigned));
    saveDraft();
  }
  if (over) online.finish();
  updateUI(); draw();
}

async function sendTurn() {
  if (!canAct()) return;
  if (online.draft.length > 1024) return toast('За ход доступно не более 1024 действий.');
  const prev = online.head;
  online.sending = true;
  updateUI();
  try {
    const moves = online.draft.map(a => a.slice());
    await online.send({action:'turn', game:online.id, prev, moves});
  } catch (error) {
    if (prev === online.head) {
      online.sending = false;
      toast(error.message || 'Не удалось отправить ход');
      updateUI();
    }
  }
}

function enterMatch(match, me, handlers) {
  if (online || !match.join || !match.players.includes(me)) return;
  online = {
    ...handlers, id:match.id, head:match.join, index:0, seat:match.players.indexOf(me),
    players:[...match.players], key:'slopiyoy.draft.v1:' + JSON.stringify([me, match.id]),
    draft:[], applying:true, sending:false
  };
  document.body.classList.add('online');
  $('menuBtn').hidden = true;
  $('roomBtn').hidden = false;
  $('roomBtn').onclick = () => $('matchMenu').showModal();
  $('resultNew').textContent = 'В лобби';
  $('matchBack').onclick = () => $('matchMenu').close();
  $('matchExit').onclick = handlers.exit;
  $('matchHelp').onclick = () => $('help').showModal();
  $('resign').onclick = () => $('forfeit').showModal();
  $('stayMatch').onclick = () => $('forfeit').close();
  $('confirmResign').onclick = async () => {
    $('confirmResign').disabled = true;
    try { await handlers.send({action:'resign', game:match.id, prev:online.head}); }
    catch (e) { $('forfeit').close(); $('matchMenu').close(); toast(e.message); }
    finally { $('confirmResign').disabled = false; }
  };
  $('menu').close();
  makeWorld({size:match.size, count:2, humans:2, rules:match.rules, seed:match.seed, trees:0.1, fog:false, difficulty:1});
  $('versus').replaceChildren();
  match.players.forEach((name, seat) => {
    const row = document.createElement('span'), dot = document.createElement('i');
    dot.className = 'dot'; dot.style.backgroundColor = playerColor(seat);
    row.append(dot, seat === online.seat ? 'Вы · ' + name : name);
    $('versus').append(row);
  });
  online.base = snapshot();
  online.applying = false;
  let saved;
  try { saved = JSON.parse(localStorage.getItem(online.key)); } catch {}
  updateMatch(match);
  if (canAct() && saved?.prev === online.head) {
    online.applying = true;
    if (!playMoves(saved.moves, true)) {
      restore(online.base); online.draft = []; history = [];
    }
    online.applying = false;
  }
  saveDraft();
  fitMap(); updateUI(); draw();
}

function enterSolo(exit) {
  $('exitSolo').hidden = false;
  $('exitSolo').onclick = exit;
}

window.Slopiyoy = Object.freeze({enterMatch, updateMatch, enterSolo});
