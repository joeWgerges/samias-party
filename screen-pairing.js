import { createHash, randomBytes, randomInt } from 'node:crypto';
import { MAX_EXTRA_TVS } from './public/room-limits.js';

// The main TV approves one named request at a time. A waiting screen has no
// access to the board. Every request reserves one remaining place until it
// expires, is cancelled, or becomes an approved screen.
const REQUEST_MS = 120_000;
const colors = ['Golden', 'Red', 'Green', 'Blue', 'Silver', 'Purple', 'White', 'Pink'];
const symbols = ['Bell', 'Star', 'Tree', 'Snowflake', 'Mittens', 'Sleigh', 'Stocking', 'Gift', 'Candle', 'Scarf'];
const labels = colors.flatMap(color => symbols.map(symbol => color + ' ' + symbol));
const digest = token => createHash('sha256').update('display:' + token).digest('hex');
const publicRequest = ({ id, label, expiresAt }) => ({ id, label, expiresAt });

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
    const valid = Array.isArray(saved) ? saved.filter(s => typeof s === 'string' && /^[0-9a-f]{64}$/.test(s)) : [];
    room.screenGrants = new Set([...new Set(valid)].slice(0, MAX_EXTRA_TVS));
    room.screenRequests = [];
  }

  function active(room) {
    return new Set([...room.sockets].filter(ws => ws.screenGrant && ws.readyState === 1).map(ws => ws.screenGrant));
  }

  function status(room) {
    const first = room.screenRequests[0];
    return {
      total: room.screenGrants.size, limit: MAX_EXTRA_TVS, connected: active(room).size,
      pending: first && first.expiresAt > now()
        ? { ...publicRequest(first), waiting: room.screenRequests.length - 1 } : null,
    };
  }

  function request(room, socket, ip) {
    if (room.screenGrants.size + room.screenRequests.length >= MAX_EXTRA_TVS) return null;
    const options = labels.filter(label => room.screenRequests.every(req => req.label !== label));
    const label = options[randomInt(options.length)];
    const pair = {
      socket, id: randomBytes(16).toString('hex'), label, budget: attempts.get(ip),
      expiresAt: room.screenRequests.length ? null : now() + REQUEST_MS,
    };
    room.screenRequests.push(pair);
    return pair;
  }

  function take(room, id) {
    const i = room.screenRequests.findIndex(pair => pair.id === id);
    if (i < 0) return null;
    const [pair] = room.screenRequests.splice(i, 1);
    clearTimeout(pair.timeout);
    // Each family has the full two minutes once the main TV sees its name.
    if (i === 0 && room.screenRequests.length) room.screenRequests[0].expiresAt = now() + REQUEST_MS;
    return pair;
  }

  function approve(room, id) {
    if (room.screenRequests[0]?.id !== id) return null;
    const pair = take(room, id);
    if (!pair) return null;
    const { socket } = pair;
    if (pair.expiresAt <= now() || socket.readyState !== 1 || room.screenGrants.size >= MAX_EXTRA_TVS) return { socket };
    const token = randomBytes(32).toString('base64url');
    const grant = digest(token);
    room.screenGrants.add(grant);
    // Keep failed and unapproved attempts limited. A real household may
    // connect nine TVs on one Wi-Fi network and then replace a device.
    if (pair.budget?.count > 0) pair.budget.count--;
    return { socket, token, grant };
  }

  function resume(room, token) {
    if (!room || typeof token !== 'string' || !/^[0-9A-Za-z_-]{43}$/.test(token)) return null;
    const grant = digest(token);
    return room.screenGrants.has(grant) ? grant : null;
  }

  function forgetOffline(room) {
    const connected = active(room);
    for (const grant of room.screenGrants) if (!connected.has(grant)) room.screenGrants.delete(grant);
  }

  return { allow, initialize, status, request, take, approve, resume, forgetOffline };
}
