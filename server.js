import { createServer } from 'node:http';
import { gzipSync } from 'node:zlib';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';
import { connectStore, trackScores, scoreCodec } from './score-store.js';
import { fileURLToPath } from 'node:url';
import { createDashboardAccess, dashboardConfigured } from './dashboard-access.js';
import { createDashboardStats } from './dashboard-stats.js';
import { createViewStream } from './view-stream.js';
import { MAX_TVS } from './public/room-limits.js';
import { createScreenPairing } from './screen-pairing.js';
import { applyOwnerRecovery } from './room-recovery.js';
import { setTimeout as delay } from 'node:timers/promises';
import { WebSocketServer } from 'ws';
import qrcode from 'qrcode-generator';
import { Party, MAX_PLAYERS } from './game.js';
import { toSvg } from './public/ink.js';

// Every device can request the same drawing. Encode each published SVG
// once, without extending the lifetime of the underlying stroke array.
const compressedArt = new WeakMap();
function svgResponse(req, strokes) {
  const acceptsGzip = (req.headers['accept-encoding'] ?? '').split(',').some(entry => {
    const [encoding, preference] = entry.trim().toLowerCase().split(/\s*;\s*/);
    return encoding === 'gzip' && (preference === undefined || Number(preference.replace(/^q=/, '')) > 0);
  });
  if (!acceptsGzip) return { body: toSvg(strokes), headers: {} };
  if (!compressedArt.has(strokes)) compressedArt.set(strokes, gzipSync(toSvg(strokes), { level: 1 }));
  return { body: compressedArt.get(strokes), headers: { 'content-encoding': 'gzip' } };
}

const PORT = Number(process.env.PORT) || 4477;
const PUBLIC_APP_URL = (process.env.PUBLIC_APP_URL || process.env.PUBLIC_URL || (process.env.RAILWAY_PUBLIC_DOMAIN ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}` : '')).replace(/\/+$/, '');
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGIN || '*')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
const MAX_ROOMS = Number(process.env.MAX_ROOMS) || 200;
if (process.env.SCORE_STORE_URL && !process.env.SCORE_STORE_SECRET) throw Error('Configure a private SCORE_STORE_SECRET to enable score recovery.');
const store = await connectStore(process.env.SCORE_STORE_URL);
// The dashboard is separate from TV and phone permissions. All requests use
// the browser's own origin, including the public site's reverse proxy.
let ownerStats = null;
const ownerAccess = createDashboardAccess({
  passwordHash: process.env.DASHBOARD_PASSWORD_HASH,
  origins: ['https://samiasparty.com', 'https://www.samiasparty.com', process.env.RENDER_EXTERNAL_URL,
    PUBLIC_APP_URL, `http://localhost:${PORT}`, `http://127.0.0.1:${PORT}`].filter(Boolean),
  getReport: () => ownerStats?.report(),
});
const prefix = 'samia:room:v1:';
const roomCodec = code => scoreCodec(process.env.SCORE_STORE_SECRET, prefix + code);
const keyDigest = key => typeof key === 'string' && createHash('sha256').update(key).digest('hex');
const EMPTY_ROOM_TTL_MS = Number(process.env.EMPTY_ROOM_TTL_MS) || (store ? 24 * 60 * 60_000 : 30 * 60_000);
const MAX_ROOM_IDLE_MS = Number(process.env.MAX_ROOM_IDLE_MS) || (store ? 24 : 6) * 60 * 60_000;
const RATE_LIMIT_ENABLED = process.env.RATE_LIMIT !== '0';
const root = (p) => fileURLToPath(new URL(p, import.meta.url));

// ---- room codes ----

const CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ'; // omit I, L, O for readability on TVs
const BLOCKED_CODES = new Set([
  'ANAL', 'ANUS', 'ARSE', 'CLIT', 'COCK', 'COON', 'CRAP', 'CUNT', 'DAMN', 'DICK',
  'DYKE', 'FAGS', 'FART', 'FUCK', 'GOOK', 'HELL', 'HOMO', 'JERK', 'JIZZ', 'KIKE',
  'KNOB', 'MUFF', 'NAZI', 'NIGA', 'PISS', 'POOP', 'PORN', 'PRIK', 'PUSS', 'RAPE',
  'SHAG', 'SHIT', 'SLUT', 'SMUT', 'SPIC', 'SUCK', 'TITS', 'TURD', 'TWAT', 'WANK',
]);

export function normalizeCode(raw) {
  return String(raw ?? '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
}

function generateCode() {
  for (let tries = 0; tries < 200; tries++) {
    const bytes = randomBytes(4);
    let code = '';
    for (let i = 0; i < 4; i++) code += CODE_CHARS[bytes[i] % CODE_CHARS.length];
    if (!BLOCKED_CODES.has(code) && !rooms.has(code)) return code;
  }
  return null;
}

// ---- static files (used for local dev or single-host deployment) ----

const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', woff2: 'font/woff2', svg: 'image/svg+xml' };
const files = new Map();
const addFile = (route, relPath) => {
  const full = root(relPath);
  if (existsSync(full)) files.set(route, { path: full, type: TYPES[relPath.split('.').pop()] || 'application/octet-stream' });
};
for (const name of readdirSync(root('./public'))) {
  if (name === 'vendor') continue;
  addFile(`/${name}`, `./public/${name}`);
}
if (existsSync(root('./public/vendor'))) {
  for (const name of readdirSync(root('./public/vendor'))) addFile(`/vendor/${name}`, `./public/vendor/${name}`);
}
// Fall back to node_modules if public/vendor wasn't populated yet
if (!files.has('/vendor/preact.js')) addFile('/vendor/preact.js', './node_modules/htm/preact/standalone.module.js');
if (!files.has('/vendor/display.woff2')) addFile('/vendor/display.woff2', './node_modules/@fontsource/bowlby-one/files/bowlby-one-latin-400-normal.woff2');
if (!files.has('/vendor/body.woff2')) addFile('/vendor/body.woff2', './node_modules/@fontsource-variable/familjen-grotesk/files/familjen-grotesk-latin-wght-normal.woff2');
if (!files.has('/vendor/body-ext.woff2')) addFile('/vendor/body-ext.woff2', './node_modules/@fontsource-variable/familjen-grotesk/files/familjen-grotesk-latin-ext-wght-normal.woff2');

// ---- QR codes ----

function qr(url) {
  if (!url) return null;
  const code = qrcode(0, 'M');
  code.addData(url);
  code.make();
  const size = code.getModuleCount();
  let path = '';
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (code.isDark(y, x)) path += `M${x} ${y}h1v1h-1z`;
  return { url, size, path };
}

// ---- CORS helpers ----

function corsOrigin(req) {
  const origin = req.headers.origin;
  if (ALLOWED_ORIGINS.includes('*')) return origin || '*';
  if (origin && ALLOWED_ORIGINS.includes(origin)) return origin;
  return ALLOWED_ORIGINS[0] || '*';
}

function corsHeaders(req) {
  return {
    'access-control-allow-origin': corsOrigin(req),
    'access-control-allow-methods': 'GET, POST, OPTIONS',
    'access-control-allow-headers': 'content-type',
    vary: 'Origin',
  };
}

function sendJson(req, res, status, data) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...corsHeaders(req) });
  res.end(JSON.stringify(data));
}

function resolveAppUrl(req) {
  if (PUBLIC_APP_URL) return PUBLIC_APP_URL;
  const origin = req.headers.origin;
  if (origin && /^https?:\/\/[^/\s]+$/i.test(origin)) return origin.replace(/\/+$/, '');
  const proto = req.headers['x-forwarded-proto']?.split(',')[0]?.trim() || 'http';
  const host = req.headers['x-forwarded-host']?.split(',')[0]?.trim() || req.headers.host || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

// ---- rate limiter for room creation ----

const roomCreates = new Map();
function allowCreate(ip) {
  if (!RATE_LIMIT_ENABLED) return true;
  const now = Date.now();
  const windowMs = 10 * 60_000;
  const hits = (roomCreates.get(ip) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= 30) {
    roomCreates.set(ip, hits);
    return false;
  }
  hits.push(now);
  roomCreates.set(ip, hits);
  return true;
}

// ---- multi-family room manager ----

const rooms = new Map();
const screens = createScreenPairing({ rateLimit: RATE_LIMIT_ENABLED });
const send = (ws, msg) => ws.readyState === 1 && ws.send(JSON.stringify(msg));

// Cache the room invitation and reuse one public frame per broadcast.
// Host recovery data and players' private choices stay on their own sockets.
function emitView(ws, view, backup, shared) {
  const message = ws.viewStream ? ws.viewStream(view, backup, shared.signatures ??= {}) : { t: 'view', view, backup };
  if (message) send(ws, message);
}

function pushView(room, ws, shared = {}) {
  if (ws.readyState !== 1) return;
  if (ws.isHost || ws.screenGrant) {
    if (!room.links) {
      const url = `${room.appUrl}/join/${room.code}`;
      room.links = { online: qr(url), url, wifi: null, tunnel: 'ready' };
    }
    const links = room.links;
    const tv = shared.board ??= room.party.view('host', shared);
    if (ws.screenGrant) {
      if (!shared.display) {
        const { version, now, sceneId, players, games, scene, captainId } = tv;
        shared.display = { screenOnly: true, version, now, sceneId, players, games, scene,
          roomCode: room.code, links, controls: [], captainId };
      }
      if (ws.viewStream && tv.players.length > 24) return emitView(ws, shared.display, undefined, shared);
      // Reset any previous incremental state if a large room shrinks.
      if (ws.viewStream) ws.viewStream = createViewStream();
      shared.encoded ??= JSON.stringify({ t: 'view', view: shared.display });
      return ws.send(shared.encoded);
    }
    const backup = room.scores?.value && room.scores.value !== ws.lastBackup ? room.scores.value : undefined;
    if (backup) ws.lastBackup = backup;
    emitView(ws, {
      ...tv, roomCode: room.code, saveStatus: room.scores?.status,
      links, screens: screens.status(room),
    }, backup, shared);
  } else if (ws.playerId) {
    emitView(ws, { ...room.party.view(ws.playerId, shared), roomCode: room.code }, undefined, shared);
  }
}

function refreshHosts(room) {
  for (const ws of room.sockets) if (ws.isHost) pushView(room, ws);
}

function broadcast(room) {
  if (room.queued) return;
  room.queued = true;
  setImmediate(() => {
    room.queued = false;
    room.scores?.changed();
    if (rooms.get(room.code) === room && !stopping) ownerStats?.observe(room);
    const shared = {};
    for (const ws of room.sockets) pushView(room, ws, shared);
  });
}

function cleanupRooms() {
  const now = Date.now();
  for (const [code, room] of rooms) {
    const idle = now - room.lastActivity;
    const emptyExpired = room.sockets.size === 0 && idle > EMPTY_ROOM_TTL_MS;
    const stale = idle > MAX_ROOM_IDLE_MS;
    if (!emptyExpired && !stale) continue;
    dismissAllScreensWaiting(room, 'This party has ended.');
    for (const ws of room.sockets) ws.close(4004, 'Room expired');
    ownerStats?.observe(room, 'close');
    room.party.dispose();
    void room.scores?.stop();
    rooms.delete(code);
  }
}

function createRoom(appUrl) {
  cleanupRooms();
  if (rooms.size >= MAX_ROOMS) return null;
  const code = generateCode();
  if (!code) return null;
  const hostKey = randomBytes(24).toString('base64url');
  openRoom({ code, appUrl, hostDigest: keyDigest(hostKey), activeAt: Date.now() });
  return { code, appUrl, hostKey };
}

// Fast arena updates are identical for every display. Serialize them once.
function sendLive(room, message, everyone = false) {
  const frame = JSON.stringify(message);
  for (const ws of room.sockets) {
    if (ws.readyState !== 1) continue;
    if (ws.isHost || ws.screenGrant) ws.send(frame);
    else if (everyone && ws.playerId) {
      if (message.t === 'race' && room.party.players.size > 24 && ws.viewStream) {
        const mine = message.progress[ws.playerId];
        if (mine) send(ws, { t: 'race', progress: { [ws.playerId]: mine } });
      } else ws.send(frame);
    }
  }
}

function openRoom({ code, appUrl, hostDigest, activeAt, party: saved, screenGrants }, initial = null) {
  const room = {
    code, hostDigest, appUrl, activeAt, lastActivity: activeAt,
    sockets: new Set(), queued: false, party: null,
  };
  screens.initialize(room, initial ? screenGrants : undefined);
  room.party = new Party({
    onChange: () => broadcast(room),
    onGameStart: () => ownerStats?.observe(room, 'begin'),
    onTick: (tick, everyone) => sendLive(room, { t: 'tick', ...tick }, everyone),
    onTell: (id, msg) => {
      for (const ws of room.sockets) if (ws.playerId === id) send(ws, msg);
    },
    onRace: progress => sendLive(room, { t: 'race', progress }, true),
  });
  // The host can run the hunt across all the homes already on screen.
  // Additional displays are still approved by the host, never geolocated.
  Object.defineProperty(room.party, 'pictureHomeCount', {
    get: () => Math.max(2, 1 + screens.status(room).connected),
  });
  if (saved) room.party.restore(saved, { persistent: true });
  rooms.set(code, room);
  if (store) {
    room.scores = trackScores({
      store, key: prefix + code, initial, ttl: EMPTY_ROOM_TTL_MS,
      ...roomCodec(code),
      getState() {
        const { at, ...party } = room.party.snapshot();
        const grants = room.screenGrants.size ? { screenGrants: [...room.screenGrants] } : {};
        return { code, hostDigest, appUrl, activeAt: room.activeAt, party, ...grants };
      },
      onStatus(status) { if (status !== 'saving') refreshHosts(room); },
    });
    if (!initial) room.scores.changed();
  }
  if (saved) ownerStats?.observe(room, 'restore');
  return room;
}

// Refresh the room lifetime for real participants only. Don't update storage
// for every swipe or race tap. A final disconnect starts a full grace period.
function activity(room, leaving = false) {
  room.lastActivity = Date.now();
  if (leaving || room.lastActivity - room.activeAt > 5 * 60_000) {
    room.activeAt = room.lastActivity;
    room.scores?.changed();
  }
}

function decodeRoom(code, value) {
  const record = roomCodec(code).decode(value);
  if (!/^[A-Z]{4}$/.test(code) || record.code !== code || !record.hostDigest || !Number.isFinite(record.activeAt) ||
      !Array.isArray(record.party?.players) || record.party.players.length > MAX_PLAYERS) {
    throw Error('Invalid saved party room.');
  }
  return record;
}

async function readRooms() {
  const valid = [];
  if (!store) return valid;
  for (const [key, value] of await store.list(prefix)) {
    const record = decodeRoom(key.slice(prefix.length), value);
    if (Date.now() - record.activeAt < EMPTY_ROOM_TTL_MS) valid.push({ record, value });
  }
  return valid;
}

// Render probes the replacement before routing families to it. Never make a
// probe's snapshot authoritative: the outgoing instance can still be scoring.
// Read again when real traffic arrives, before accepting any game messages.
let startup = await readRooms();
const recovery = process.env.OWNER_SCORE_RECOVERY ? {
  store, secret: process.env.SCORE_STORE_SECRET,
  encodedPlan: process.env.OWNER_SCORE_RECOVERY, ttl: EMPTY_ROOM_TTL_MS,
} : null;
if (recovery) {
  // Reject a bad plan before the health probe can retire the live process.
  const check = await applyOwnerRecovery({ ...recovery, verifyOnly: true });
  if (!['verified', 'not-current', 'expired'].includes(check)) throw Error('Recovery preflight failed.');
  console.log('Owner score preflight:', check);
}
const restoreAfterHandoff = store && (startup.length || recovery);
let starting;
async function restoreRooms() {
  if (restoreAfterHandoff) {
    await delay(recovery ? 5500 : 1200);
    if (recovery) {
      const result = await applyOwnerRecovery(recovery);
      console.log('Owner score reconciliation:', result);
      if (result === 'busy' || result === 'mismatch') throw Error('Score reconciliation needs review.');
    }
    startup = await readRooms();
  }
  if (dashboardConfigured(process.env.DASHBOARD_PASSWORD_HASH)) {
    ownerStats = await createDashboardStats({ store, secret: process.env.SCORE_STORE_SECRET });
  }
  for (const { record, value } of startup) openRoom(record, value);
  startup = null;
}
function readyForRooms() {
  return starting ??= restoreRooms().catch(error => {
    starting = null;
    console.error('Room handoff incomplete. Waiting for the next connection.');
    throw error;
  });
}
if (!restoreAfterHandoff) await readyForRooms();
if (store) console.log('Room score storage connected.');

// The TV keeps a sealed copy in case the free cache also restarts. A current
// room (including a saved reset) is always authoritative. Room codes, original
// TV keys, expiry and the server's encryption key must all match.
function recoverTVRoom(code, msg) {
  if (!store || !msg?.backup || msg.t !== 'openTV' || rooms.size >= MAX_ROOMS) return;
  let record;
  try { record = decodeRoom(code, msg.backup); } catch { return; }
  if (record.hostDigest !== keyDigest(msg.key) || Date.now() - record.activeAt >= EMPTY_ROOM_TTL_MS) return;
  return openRoom({ ...record, activeAt: Date.now() });
}

function attach(room, ws, player) {
  for (const other of room.sockets) {
    if (other !== ws && other.playerId === player.id) {
      other.playerId = null;
      send(other, { t: 'replaced' });
      other.close();
    }
  }
  if (ws.viewStream) ws.viewStream = createViewStream();
  ws.playerId = player.id;
  activity(room);
  send(ws, { t: 'welcome', token: player.token, roomCode: room.code });
  room.party.setConnected(player.id, true);
  pushView(room, ws);
}

function dropPlayer(room, id) {
  for (const ws of room.sockets) {
    if (ws.playerId !== id) continue;
    ws.playerId = null;
    send(ws, { t: 'bye' });
  }
  room.party.kick(id);
}

function onPlayerMessage(room, ws, msg) {
  if (msg.t === 'hello') {
    const player = room.party.findByToken(msg.token);
    return player ? attach(room, ws, player) : send(ws, { t: 'bye' });
  }
  if (msg.t === 'join') {
    if (ws.playerId) return;
    const { player, error } = room.party.join(msg.name);
    return error ? send(ws, { t: 'error', message: error }) : attach(room, ws, player);
  }
  if (!ws.playerId) return;
  const reply = room.party.act(ws.playerId, msg);
  if (reply) send(ws, reply);
}

function onHostMessage(room, ws, msg) {
  if (msg.t === 'control') room.party.control(msg);
  if (msg.t === 'kick') dropPlayer(room, msg.id);
  if (msg.t === 'admin') room.party.setAdmin(msg.name);
  if (msg.t === 'approveScreen') {
    const result = screens.approve(room, msg.id);
    if (!result) return;
    updateWaitingTVs(room);
    if (!result.grant) {
      denyScreen(result.socket, 'This request expired. Please try again.');
      return refreshHosts(room);
    }
    send(result.socket, { t: 'screenWelcome', roomCode: room.code, token: result.token });
    room.scores?.changed();
    subscribeScreen(room, result.socket, result.grant);
  }
  if (msg.t === 'declineScreen' && room.screenRequests[0]?.id === msg.id) {
    dismissScreenRequest(room, msg.id, 'The main TV declined the request.');
  }
  if (msg.t === 'forgetOfflineScreens') {
    screens.forgetOffline(room);
    room.scores?.changed();
    refreshHosts(room);
  }
  if (msg.t === 'revokeScreens') {
    dismissAllScreensWaiting(room, 'The main TV cancelled the request.');
    room.screenGrants.clear();
    for (const other of room.sockets) if (other.screenGrant) disconnectScreen(room, other);
    room.scores?.changed();
    refreshHosts(room);
  }
}

// A display never goes through the host or player message handlers.
function denyScreen(ws, message) {
  if (ws.readyState !== 1) return;
  send(ws, { t: 'screenError', message });
  ws.close(4003, 'Screen not connected');
}

function dismissScreenRequest(room, id, reason) {
  const pair = screens.take(room, id);
  if (!pair) return;
  if (reason) denyScreen(pair.socket, reason);
  updateWaitingTVs(room);
  refreshHosts(room);
}

// Waiting TVs see only their own label, position and deadline. Only the
// front request runs a timer and its ID stays on the main TV.
function updateWaitingTVs(room) {
  room.screenRequests.forEach((request, ahead) => {
    if (request.ahead === ahead) return;
    request.ahead = ahead;
    const { id, label, expiresAt, socket } = request;
    if (ahead === 0) {
      request.timeout = setTimeout(() => {
        dismissScreenRequest(room, id, 'Approval timed out. Please try again.');
      }, Math.max(1, expiresAt - Date.now())).unref();
    }
    send(socket, { t: 'screenPending', label, ahead, expiresAt, now: Date.now() });
  });
}

function dismissAllScreensWaiting(room, reason) {
  for (const pair of room.screenRequests.splice(0)) {
    clearTimeout(pair.timeout);
    denyScreen(pair.socket, reason);
  }
}

function disconnectScreen(room, ws) {
  room.sockets.delete(ws);
  ws.screenGrant = null;
  denyScreen(ws, 'This TV was disconnected. Enter the room code to ask again.');
}

function subscribeScreen(room, ws, grant) {
  // A page refresh can briefly leave two sockets for one approved browser.
  for (const old of room.sockets) if (old.screenGrant === grant) disconnectScreen(room, old);
  ws.isScreen = true;
  ws.screenGrant = grant;
  subscribeRoom(room, ws);
  refreshHosts(room);
}

function connectScreen(ws, req) {
  const timeout = setTimeout(() => denyScreen(ws, 'Please enter the room code again.'), 15_000).unref();
  ws.once('close', () => clearTimeout(timeout));
  ws.once('message', data => {
    clearTimeout(timeout);
    if (stopping) return ws.close();
    let msg;
    try { msg = JSON.parse(data); } catch { return denyScreen(ws, 'Please try again.'); }
    if (msg?.t === 'openScreen') {
      const room = rooms.get(msg.roomCode);
      const grant = screens.resume(room, msg.token);
      if (!grant) return denyScreen(ws, 'This TV needs approval again. Enter the room code.');
      return subscribeScreen(room, ws, grant);
    }
    const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress;
    if (!screens.allow(ip)) return denyScreen(ws, 'Too many requests. Please wait five minutes and try again.');
    const room = msg?.t === 'pairScreen' && typeof msg.code === 'string' && /^[A-Z]{4}$/.test(msg.code) && rooms.get(msg.code);
    if (!room || ![...room.sockets].some(s => s.isHost && s.readyState === 1)) {
      return denyScreen(ws, 'Check the room code and make sure the main TV is connected.');
    }
    const request = screens.request(room, ws, ip);
    if (!request) return denyScreen(ws, room.screenRequests.length
      ? 'The remaining TV spots are awaiting approval. Please try again shortly.'
      : `All ${MAX_TVS} TV spots are taken. Ask the main TV to free a spot.`);
    ws.once('close', () => dismissScreenRequest(room, request.id));
    updateWaitingTVs(room);
    refreshHosts(room);
  });
}

// ---- HTTP server ----

const server = createServer(function route(req, res) {
  let pathname;
  try {
    pathname = new URL(req.url, 'http://x').pathname;
  } catch {
    return res.writeHead(400).end('Bad request');
  }

  if (req.method === 'OPTIONS' && !pathname.startsWith('/api/dashboard/')) {
    res.writeHead(204, corsHeaders(req));
    return res.end();
  }
  if (startup && (pathname.startsWith('/api/') || pathname.startsWith('/art/'))) {
    void readyForRooms().then(() => {
      if (!res.destroyed) route(req, res);
    }).catch(() => {
      if (!res.headersSent) {
        if (pathname.startsWith('/api/dashboard/')) {
          res.writeHead(503, { 'cache-control': 'private, no-store', 'retry-after': '5' });
        } else {
          res.writeHead(503, {
            'content-type': 'application/json; charset=utf-8',
            'cache-control': 'no-store',
            'retry-after': '5',
            ...corsHeaders(req),
          });
        }
      }
      res.end(pathname.startsWith('/api/dashboard/') ? undefined : JSON.stringify({ error: 'The party server is starting up. Please try again in a moment.' }));
    });
    return;
  }
  // These routes must never inherit the permissive public game CORS policy.
  if (pathname.startsWith('/api/dashboard/')) {
    void ownerAccess(req, res, pathname).catch(() => {
      if (!res.headersSent) res.writeHead(500, { 'cache-control': 'private, no-store' });
      res.end();
    });
    return;
  }

  if (pathname === '/health') {
    let players = startup?.reduce((n, item) => n + item.record.party.players.length, 0) ?? 0;
    for (const room of rooms.values()) players += room.party.players.size;
    const connected = [...rooms.values()].filter(room => [...room.sockets].some(ws => ws.isHost || ws.screenGrant || ws.playerId)).length;
    return sendJson(req, res, 200, { ok: true, rooms: startup?.length ?? rooms.size, players, connected, scoreStorage: Boolean(store) });
  }

  if (req.method === 'POST' && pathname === '/api/rooms') {
    const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress || 'unknown';
    if (!allowCreate(ip)) return sendJson(req, res, 429, { error: 'Too many parties created recently. Try again in a few minutes.' });
    const room = createRoom(resolveAppUrl(req));
    if (!room) return sendJson(req, res, 503, { error: 'All party rooms are busy right now. Please try again shortly.' });
    return sendJson(req, res, 201, { code: room.code, hostKey: room.hostKey, joinUrl: `${room.appUrl}/join/${room.code}` });
  }

  const roomCheck = req.method === 'GET' && pathname.match(/^\/api\/rooms\/([A-Za-z0-9]{1,8})$/);
  if (roomCheck) {
    const code = normalizeCode(roomCheck[1]);
    const room = rooms.get(code);
    if (!room) return sendJson(req, res, 404, { exists: false, error: 'Room not found. Check the 4-letter code on the TV.' });
    return sendJson(req, res, 200, {
      exists: true,
      code: room.code,
      players: room.party.players.size,
      maxPlayers: MAX_PLAYERS,
      full: room.party.players.size >= MAX_PLAYERS,
    });
  }

  const art = pathname.match(/^\/art\/([A-Za-z]{4})\/([0-9a-f-]{36})\.(svg|json)$/);
  if (art) {
    const room = rooms.get(normalizeCode(art[1]));
    const strokes = room?.party.gallery.get(art[2]);
    if (!strokes) return res.writeHead(404, corsHeaders(req)).end('Not found');
    if (art[3] === 'json') return sendJson(req, res, 200, strokes);
    const svg = svgResponse(req, strokes);
    res.writeHead(200, {
      'content-type': 'image/svg+xml',
      'cache-control': 'private, max-age=86400',
      'content-security-policy': "default-src 'none'",
      ...corsHeaders(req), ...svg.headers, vary: 'Origin, Accept-Encoding',
    });
    return res.end(svg.body);
  }

  // SPA / multi-page routes for local dev or single-host mode
  let file = files.get(pathname);
  if (!file) {
    if (pathname === '/') file = files.get('/index.html');
    else if (pathname === '/dashboard' || pathname === '/dashboard/') file = files.get('/dashboard.html');
    else if (/^\/screen\/?$/.test(pathname)) file = files.get('/host.html');
    else if (/^\/(host|tv)(\/[A-Za-z]{4})?$/.test(pathname)) file = files.get('/host.html');
    else if (/^\/(join|play)(\/[A-Za-z]{4})?$/.test(pathname)) file = files.get('/play.html');
  }
  if (!file) return res.writeHead(404).end('Not found');
  if (pathname.startsWith('/dashboard')) {
    res.setHeader('content-security-policy', "default-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'");
    res.setHeader('x-frame-options', 'DENY');
    res.setHeader('x-content-type-options', 'nosniff');
    res.setHeader('referrer-policy', 'no-referrer');
    res.setHeader('x-robots-tag', 'noindex, nofollow');
  }
  res.writeHead(200, {
    'content-type': file.type,
    'cache-control': pathname.startsWith('/dashboard') ? 'private, no-store' : pathname.startsWith('/vendor') ? 'public, max-age=86400' : 'no-cache',
  });
  res.end(readFileSync(file.path));
});

// ---- WebSocket server ----

const wss = new WebSocketServer({ noServer: true, path: '/ws', maxPayload: 200_000 });
server.on('upgrade', (req, socket, head) => {
  socket.on('error', () => socket.destroy());
  const accept = () => {
    if (socket.destroyed || stopping) return socket.destroy();
    wss.handleUpgrade(req, socket, head, ws => wss.emit('connection', ws, req));
  };
  if (!startup) return accept();
  void readyForRooms().then(accept).catch(() => socket.destroy());
});
wss.on('error', () => {});
wss.on('connection', (ws, req) => {
  ws.on('error', () => {});
  const params = new URL(req.url, 'http://x').searchParams;
  if (params.get('updates') === '1') ws.viewStream = createViewStream();
  const code = normalizeCode(params.get('room'));
  const missing = () => {
    send(ws, { t: 'missing' });
    ws.close(4004, 'Room not found');
  };
  if (params.get('role') === 'screen') return connectScreen(ws, req);
  if (params.get('role') === 'tv') {
    // Don't attach a TV to any room until it proves it owns the invitation.
    const expiry = setTimeout(() => ws.close(4003, 'Not allowed'), 15_000).unref();
    ws.once('close', () => clearTimeout(expiry));
    ws.once('message', data => {
      clearTimeout(expiry);
      if (stopping) return ws.close();
      let msg;
      try { msg = JSON.parse(data); } catch { return ws.close(4003, 'Not allowed'); }
      const room = rooms.get(code) ?? recoverTVRoom(code, msg);
      if (!room) return missing();
      if (msg?.t !== 'openTV' || keyDigest(msg.key) !== room.hostDigest) {
        send(ws, { t: 'denied' });
        return ws.close(4003, 'Not allowed');
      }
      ws.isHost = true;
      subscribeRoom(room, ws);
    });
    return;
  }
  const room = rooms.get(code);
  if (!room) return missing();
  if (params.get('role') === 'host') {
    if (keyDigest(params.get('key')) !== room.hostDigest) return ws.close(4003, 'Not allowed');
    ws.isHost = true;
  }
  subscribeRoom(room, ws);
});

function subscribeRoom(room, ws) {
  ws.alive = true;
  if (ws.isHost) {
    // A verified reopen replaces the original TV tab. It never uses an
    // extra-TV place or creates a second set of main-screen controls.
    for (const previous of room.sockets) {
      if (!previous.isHost) continue;
      room.sockets.delete(previous);
      previous.isHost = false;
      send(previous, { t: 'replaced' });
      previous.close(1000, 'Main TV reopened');
    }
    activity(room);
  }
  room.sockets.add(ws);
  if (ws.isHost || ws.screenGrant) pushView(room, ws);

  ws.on('pong', () => { ws.alive = true; });
  ws.on('message', (data) => {
    let msg;
    if (stopping || !room.sockets.has(ws)) return;
    try { msg = JSON.parse(data); } catch { return; }
    if (!msg || typeof msg !== 'object') return;
    try {
      if (ws.isScreen) {
        if (!ws.screenGrant || !room.screenGrants.has(ws.screenGrant)) return;
        if (msg.t === 'sync') return send(ws, { t: 'sync', now: Date.now() });
        if (msg.t === 'leaveScreen') {
          room.screenGrants.delete(ws.screenGrant);
          disconnectScreen(room, ws);
          room.scores?.changed();
          refreshHosts(room);
        }
        return;
      }
      if (ws.isHost || ws.playerId) {
        activity(room);
        if (msg.t === 'sync') return send(ws, { t: 'sync', now: Date.now() });
        ownerStats?.input(room);
      }
      if (ws.isHost) onHostMessage(room, ws, msg);
      else onPlayerMessage(room, ws, msg);
    } catch (err) {
      console.error('Ignored an invalid party message.');
    }
  });
  ws.on('close', () => {
    room.sockets.delete(ws);
    if (stopping || rooms.get(room.code) !== room) return;
    if (ws.screenGrant) return refreshHosts(room);
    if (ws.isHost || ws.playerId) activity(room, true);
    if (ws.playerId) room.party.setConnected(ws.playerId, false);
  });
}

setInterval(() => {
  for (const room of rooms.values()) {
    for (const ws of room.sockets) {
      if (!ws.alive) { ws.terminate(); continue; }
      ws.alive = false;
      ws.ping();
    }
  }
}, 10_000).unref();

setInterval(cleanupRooms, 60_000).unref();
setInterval(() => { void ownerStats?.checkpoint(); }, 15_000).unref();

let stopping = false;
async function stop() {
  if (stopping) return;
  stopping = true;
  setTimeout(() => process.exit(1), 8000).unref();
  server.close();
  await Promise.all([...rooms.values()].map(async room => {
    for (const request of room.screenRequests) clearTimeout(request.timeout);
    ownerStats?.observe(room, 'close');
    room.party.dispose();
    room.scores?.changed();
    await room.scores?.stop();
  }));
  await ownerStats?.drain();
  store?.close();
  process.exit(0);
}
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
process.on('SIGHUP', stop);

server.on('error', (err) => {
  if (err.code !== 'EADDRINUSE') throw err;
  console.log(`Samia's Party is already running on http://localhost:${PORT}`);
  process.exit(1);
});

server.listen(PORT, () => {
  console.log(`Samia's Party room server listening on port ${PORT}`);
  if (PUBLIC_APP_URL) console.log(`Public app URL: ${PUBLIC_APP_URL}`);
  else console.log(`Local app URL:  http://localhost:${PORT}`);
  if (process.platform === 'darwin' && process.argv.includes('--open')) {
    spawn('open', [`http://localhost:${PORT}`], { stdio: 'ignore', detached: true }).on('error', () => {}).unref();
  }
});
