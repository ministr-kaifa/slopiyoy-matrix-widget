export const BASE = 'https://zverevo.bazagon.link';
export const EVENT = 'link.bazagon.slopiyoy.v1';
export const ageLimit = 48 * 60 * 60 * 1000;
export const unique = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), x => x.toString(16).padStart(2, '0')).join('');

export function parameters() {
  const frag = location.hash.slice(1);
  const hash = new URLSearchParams(frag.includes('?') ? frag.slice(frag.indexOf('?') + 1) : frag);
  const query = new URLSearchParams(location.search);
  const read = name => hash.get(name) || query.get(name) || '';
  const bases = [...hash.getAll('matrix_base_url'), ...query.getAll('matrix_base_url')];
  if (bases.some(value => value !== BASE && value !== BASE + '/')) throw Error('Адрес сервера Matrix не совпадает.');
  const room = read('roomId') || read('room_id');
  const user = read('userId') || read('user_id');
  if (room && !/^![^/\s?#]{1,255}$/.test(room)) throw Error('Element не передал корректный ID комнаты.');
  if (user && !/^@[^:\s/]+:[^\s/?#]+$/.test(user)) throw Error('Element не передал корректный ID пользователя.');
  return {room, user};
}

export const invitation = c => typeof c.seed === 'string' && /^[a-f0-9]{32}$/.test(c.seed) &&
  ['small','medium','big'].includes(c.size) && ['slay','generic'].includes(c.rules);
const isId = value => typeof value === 'string' && value.startsWith('$') && value.length < 1024;

export class Matrix {
  constructor(context, hooks) {
    this.context = context;
    this.hooks = hooks;
    this.seen = new Set();
    this.waiting = new Map();
    this.queued = new Set();
    this.transactions = new Map();
    this.initial = [];
    this.work = Promise.resolve();
    this.searches = new Map();
    this.answers = new Set();
    this.missingKeys = false;
  }

  close() {
    this.closed = true;
    this.session?.close();
    this.session = null;
  }

  async start() {
    // Solo play must not require loading the SDK, storage or a network session.
    const {openMatrixSession} = await import('./matrix/session.js');
    if (this.closed) return;
    const {room, user} = this.context;
    const session = await openMatrixSession({
      baseUrl:BASE, roomId:room, userId:user, types:[EVENT],
      onEvent:event => {
        if (this.closed) return;
        if (this.initial) this.initial.push(event);
        else return this.enqueue([event], true);
      },
      onLogout:error => { if (!this.closed) this.hooks.invalid(error); }
    });
    if (this.closed) { session.close(); return; }
    this.session = session;
    if (session.roomId !== room || !session.userId?.startsWith('@') || (user && session.userId !== user))
      throw Error('Неверная комната или аккаунт Matrix.');
    if (typeof session.encrypted !== 'boolean') throw Error('Не удалось проверить шифрование комнаты.');
    // A token pasted into an older widget belongs to Element. Never reuse it
    // for crypto and never revoke that device when signing out of a widget.
    try { localStorage.removeItem('slopiyoy.token.v1:' + JSON.stringify([BASE, user || room])); } catch {}
    this.hooks.authenticated(session.userId);
    await this.history();
    if (this.closed) return;
    const pending = this.initial;
    this.initial = null;
    await this.enqueue(pending);
  }

  async history() {
    const pages = [];
    let from = this.older;
    const visited = new Set();
    // In encrypted rooms unrelated chat and game events have the same wire
    // type. Page only through the lobby window, with explicit older history.
    while (!this.closed && visited.size < 10 && !visited.has(from)) {
      visited.add(from);
      const {chunk, end, oldestTs, undecrypted} = await this.session.history({from, limit:100});
      if (this.closed) return;
      if (!Array.isArray(chunk)) throw Error('Не удалось загрузить партии.');
      this.missingKeys ||= !!undecrypted;
      pages.push(...chunk);
      from = end && !visited.has(end) ? end : undefined;
      if (!from || (oldestTs && oldestTs < Date.now() - ageLimit)) break;
    }
    if (this.closed) return;
    this.older = from;
    await this.enqueue(pages.reverse());
  }

  enqueue(events, live = false) {
    const next = this.work.then(() => this.receive(events, live));
    this.work = next.catch(() => {});
    return next;
  }

  async confirmOffer(e) {
    const {game, query} = e.content;
    const asked = this.searches.get(query);
    if (!asked || !invitation(e.content) || !isId(game) || this.seen.has(game) ||
        e.origin_server_ts < asked || e.origin_server_ts - asked > 120000) return null;
    // A reply is not a new game and cannot replace an existing one. Verify
    // the original encrypted event's sender and timestamp with the server.
    const key = JSON.stringify([query,e.sender]);
    if (this.answers.has(key) || this.answers.size >= 64) return null;
    this.answers.add(key);
    try {
      const original = await this.session.eventInfo(game);
      if (original.event_id !== game || original.sender !== e.sender ||
          !Number.isSafeInteger(original.origin_server_ts) || original.origin_server_ts > e.origin_server_ts ||
          e.origin_server_ts - original.origin_server_ts > ageLimit) return null;
      return original;
    } catch { return null; }
  }

  async receive(input, live = false) {
    if (this.closed) return;
    const events = [];
    // Delayed Megolm keys can reveal a join before its create event, or a
    // later turn before its predecessor. Release these in dependency order.
    const queue = [...input];
    for (const e of queue) {
      if (e?.type !== EVENT || !isId(e.event_id) || typeof e.sender !== 'string' || !e.sender.startsWith('@') ||
          (e.room_id && e.room_id !== this.context.room) || !Number.isSafeInteger(e.origin_server_ts) ||
          this.seen.has(e.event_id) || this.queued.has(e.event_id)) continue;
      const c = e.content;
      if (!c || !['create','cancel','join','turn','resign','find','offer'].includes(c.action)) continue;
      if (c.action === 'find' && this.session?.encrypted) {
        if (e.sender === this.session.userId) this.searches.set(e.event_id, e.origin_server_ts);
        else if (live && Math.abs(Date.now() - e.origin_server_ts) < 120000) this.hooks.search?.(e.event_id);
      }
      const offer = c.action === 'offer';
      if (offer && (!this.session?.encrypted || !isId(c.query))) continue;
      if (c.action !== 'create' && c.action !== 'find') {
        if (!isId(c.game) || (c.action === 'turn' && !isId(c.prev))) continue;
        const needs = offer ? (this.seen.has(c.query) ? null : c.query) :
          !this.seen.has(c.game) ? c.game :
          ((c.action === 'turn' || c.action === 'resign') && isId(c.prev) && !this.seen.has(c.prev)) ? c.prev : null;
        if (needs) {
          if (needs === e.event_id || this.queued.size >= 4096) continue;
          if (!this.waiting.has(needs)) this.waiting.set(needs, []);
          this.waiting.get(needs).push(e);
          this.queued.add(e.event_id);
          continue;
        }
      }
      const original = offer ? await this.confirmOffer(e) : null;
      if (this.closed) return;
      this.seen.add(e.event_id);
      if (offer && !original) continue;
      const anchor = original?.event_id || e.event_id;
      this.seen.add(anchor);
      if (c.action !== 'find') events.push(offer ? {...e, original} : e);
      const ready = this.waiting.get(anchor);
      if (ready) {
        this.waiting.delete(anchor);
        for (const child of ready) {
          this.queued.delete(child.event_id);
          queue.push(child);
        }
      }
    }
    this.hooks.received(events);
  }

  async send(content) {
    if (this.closed || !this.session || this.initial) throw Error('Сеанс Matrix ещё не готов.');
    const body = JSON.stringify(content);
    const limit = this.session.encrypted ? 33000 : 55000;
    if (new TextEncoder().encode(body).length > limit) throw Error('Слишком много действий за один ход.');
    const txn = this.transactions.get(body) || unique();
    this.transactions.set(body, txn);
    // The shared session checks the room before sending and owns encryption.
    // A crypto or network error must never retry as a plaintext room event.
    const data = await this.session.send(EVENT, content, txn);
    if (!isId(data?.event_id)) throw Error('Нет подтверждения от Matrix.');
    this.transactions.delete(body);
    return data.event_id;
  }
}
