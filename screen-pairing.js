import { createHash, randomBytes, randomInt } from 'node:crypto';

// The family uses the same four letters everywhere. An invitation to view
// the TV only becomes valid once the original screen accepts that exact socket.
const REQUEST_MS = 120_000;
const LIMIT = 3;
const colors = ['Golden', 'Red', 'Green', 'Blue', 'Silver', 'Purple', 'White', 'Pink'];
const symbols = ['Bell', 'Star', 'Tree', 'Snowflake', 'Mittens', 'Sleigh', 'Stocking', 'Gift', 'Candle', 'Scarf'];
const digest = token => createHash('sha256').update('display:' + token).digest('hex');

export function createScreenPairing({ now = Date.now, rateLimit = true } = {}) {
  const attempts = new Map();

  function allow(ip) {
    if (!rateLimit) return true;
    const at = now();
    for (const [k, item] of attempts) if (item.until <= at) attempts.delete(k);
    if (!attempts.has(ip)) {
      if (attempts.size >= 2048) return false;
      attempts.set(ip, { count: 0, until: at + 5 * 60_000 });
    }
    return ++attempts.get(ip).count <= 12;
  }

  function initialize(room, saved) {
    room.screenGrants = new Set(Array.isArray(saved)
      ? saved.filter(s => typeof s === 'string' && /^[0-9a-f]{64}$/.test(s)).slice(0, LIMIT) : []);
    room.screenRequest = null;
  }

  function status(room) {
    const request = room.screenRequest;
    const connected = [...room.sockets].filter(ws => ws.screenGrant && ws.readyState === 1).length;
    return {
      total: room.screenGrants.size, limit: LIMIT, connected,
      pending: request && request.expiresAt > now()
        ? { id: request.id, label: request.label, expiresAt: request.expiresAt } : null,
    };
  }

  function request(room, socket) {
    if (room.screenGrants.size >= LIMIT || room.screenRequest) return null;
    const label = colors[randomInt(colors.length)] + ' ' + symbols[randomInt(symbols.length)];
    room.screenRequest = { socket, id: randomBytes(16).toString('hex'), label, expiresAt: now() + REQUEST_MS };
    return status(room).pending;
  }

  function take(room, id) {
    const pair = room.screenRequest;
    if (!pair || pair.id !== id) return null;
    room.screenRequest = null;
    clearTimeout(pair.timeout);
    return pair;
  }

  function approve(room, id) {
    const pair = take(room, id);
    if (!pair) return null;
    const { socket } = pair;
    if (pair.expiresAt <= now() || socket.readyState !== 1 || room.screenGrants.size >= LIMIT) return { socket };
    const token = randomBytes(32).toString('base64url');
    const grant = digest(token);
    room.screenGrants.add(grant);
    return { socket, token, grant };
  }

  function resume(room, token) {
    if (!room || typeof token !== 'string' || !/^[0-9A-Za-z_-]{43}$/.test(token)) return null;
    const grant = digest(token);
    return room.screenGrants.has(grant) ? grant : null;
  }
  return { allow, initialize, status, request, take, approve, resume };
}
