export const BASE = 'https://zverevo.bazagon.link';
export const EVENT = 'link.bazagon.slopiyoy.v1';
const ENC = 'm.room.encryption';
const api = BASE + '/_matrix/client/v3';
const encode = encodeURIComponent;
const nap = ms => new Promise(resolve => setTimeout(resolve, ms));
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
  return {room, user, key:'slopiyoy.token.v1:' + JSON.stringify([BASE, user || room])};
}

export class Matrix {
  #access;
  constructor(context, token, hooks) {
    this.context = context;
    this.#access = token;
    this.hooks = hooks;
    this.room = '/rooms/' + encode(context.room);
    this.filter = JSON.stringify({
      presence:{types:[]}, account_data:{types:[]},
      room:{rooms:[context.room], state:{types:[ENC]}, ephemeral:{types:[]}, account_data:{types:[]},
        timeline:{types:[EVENT, ENC], limit:100}}
    });
    this.abort = new AbortController();
    this.seen = new Set();
    this.transactions = new Map();
    this.locked = false;
  }

  close() {
    this.#access = '';
    this.abort.abort();
  }

  async request(path, {body, notFound = false, timeout = 20000} = {}) {
    if (this.abort.signal.aborted) throw Error('Сеанс завершён.');
    const controller = new AbortController();
    const stop = () => controller.abort();
    this.abort.signal.addEventListener('abort', stop, {once:true});
    const timer = setTimeout(stop, timeout);
    try {
      const response = await fetch(api + path, {
        method: body ? 'PUT' : 'GET',
        headers: {Authorization:'Bearer ' + this.#access, ...(body ? {'Content-Type':'application/json'} : {})},
        body, credentials:'omit', cache:'no-store', redirect:'error', referrerPolicy:'no-referrer',
        signal:controller.signal
      });
      if (this.abort.signal.aborted) throw Error('Сеанс завершён.');
      if (response.status === 401) {
        this.hooks.invalid();
        throw Error('Токен недействителен. Войдите снова.');
      }
      const data = await response.json().catch(() => null);
      if (this.abort.signal.aborted) throw Error('Сеанс завершён.');
      if (notFound && response.status === 404 && data?.errcode === 'M_NOT_FOUND') return null;
      if (response.status === 403) throw Error('Недостаточно прав в этой комнате.');
      if (response.status === 429) throw Error('Сервер просит подождать. Повторите позже.');
      if (!response.ok || !data || typeof data !== 'object') throw Error('Ошибка Matrix: ' + response.status);
      return data;
    } catch (e) {
      if (e instanceof TypeError || e.name === 'AbortError') throw Error('Нет связи с Matrix. Повторите попытку.');
      throw e;
    } finally {
      clearTimeout(timer);
      this.abort.signal.removeEventListener('abort', stop);
    }
  }

  block() {
    this.locked = true;
    this.hooks.encrypted();
    throw Error('Комната зашифрована. Сетевые партии отключены.');
  }

  async checkEncryption() {
    if (this.locked || await this.request(this.room + '/state/' + ENC + '/', {notFound:true}) !== null) this.block();
  }

  async start() {
    const who = await this.request('/account/whoami');
    if (typeof who.user_id !== 'string' || !who.user_id.startsWith('@') ||
        (this.context.user && this.context.user !== who.user_id)) throw Error('Токен другого аккаунта.');
    this.me = who.user_id;
    const membership = await this.request(this.room + '/state/m.room.member/' + encode(this.me));
    if (membership.membership !== 'join') throw Error('Сначала войдите в эту комнату.');
    try {
      localStorage.setItem(this.context.key, this.#access);
    } catch { this.hooks.noStorage(); }
    this.hooks.authenticated(this.me);
    await this.checkEncryption();
    await this.sync();
    this.loop();
  }

  async backlog(from) {
    const pages = [];
    const used = new Set();
    while (from && !used.has(from)) {
      used.add(from);
      const query = new URLSearchParams({dir:'b', from, limit:'100', filter:JSON.stringify({types:[EVENT]})});
      const result = await this.request(this.room + '/messages?' + query);
      const events = result.chunk || [];
      pages.push(...events);
      if (events.some(e => this.seen.has(e.event_id))) break;
      from = result.end;
    }
    return pages.reverse();
  }

  async sync() {
    const query = new URLSearchParams({filter:this.filter, timeout:this.since ? '25000' : '0', set_presence:'offline'});
    if (this.since) query.set('since', this.since);
    const data = await this.request('/sync?' + query, {timeout:42000});
    if (typeof data.next_batch !== 'string' || !data.next_batch) throw Error('Matrix не вернул позицию синхронизации.');
    const id = this.context.room;
    if (data.rooms?.leave?.[id]) {
      this.hooks.invalid('Вы больше не в этой комнате.');
      return;
    }
    const joined = data.rooms?.join?.[id];
    const timeline = joined?.timeline;
    const fresh = timeline?.events || [];
    if ((joined?.state?.events || []).some(e => e.type === ENC) || fresh.some(e => e.type === ENC)) this.block();
    const previous = !this.since || timeline?.limited ? await this.backlog(timeline?.prev_batch || data.next_batch) : [];
    const events = [];
    for (const e of [...previous, ...fresh]) {
      if (e.type !== EVENT || typeof e.event_id !== 'string' || !e.event_id.startsWith('$') ||
          typeof e.sender !== 'string' || !e.sender.startsWith('@') ||
          (e.room_id && e.room_id !== id) || this.seen.has(e.event_id)) continue;
      this.seen.add(e.event_id);
      events.push(e);
    }
    this.since = data.next_batch;
    this.hooks.received(events);
  }

  async loop() {
    let delay = 1000;
    while (!this.abort.signal.aborted && !this.locked) {
      try {
        const previous = this.since;
        await this.sync();
        delay = 1000;
        if (previous === this.since) await nap(350);
      } catch {
        if (this.abort.signal.aborted || this.locked) return;
        this.hooks.offline();
        await nap(delay);
        delay = Math.min(delay * 2, 15000);
      }
    }
  }

  async send(content) {
    if (!this.since) throw Error('Подождите, идёт синхронизация.');
    const body = JSON.stringify(content);
    if (new TextEncoder().encode(body).length > 55000) throw Error('Слишком много действий за один ход.');
    // Encryption can be enabled in the room at any point in a match.
    await this.checkEncryption();
    const txn = this.transactions.get(body) || unique();
    this.transactions.set(body, txn);
    const data = await this.request(this.room + '/send/' + EVENT + '/' + txn, {body});
    if (!data.event_id?.startsWith('$')) throw Error('Нет подтверждения от Matrix.');
    this.transactions.delete(body);
    return data.event_id;
  }
}
