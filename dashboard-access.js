import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const derive = promisify(scrypt);
const COST = { N: 32768, r: 8, p: 3, maxmem: 48 * 1024 * 1024 };
const SESSION_MS = 8 * 60 * 60_000;
const ATTEMPT_MS = 15 * 60_000;
const MAX_BODY = 1024;
const digest = value => createHash('sha256').update(value).digest('hex');
const validPassword = value => typeof value === 'string' && Buffer.byteLength(value) >= 12 && Buffer.byteLength(value) <= 256;

/** Generate this once outside the web request and keep only the verifier in settings. */
export async function hashDashboardPassword(password) {
  if (!validPassword(password)) throw Error('Use a password of 12 to 256 UTF-8 bytes.');
  const salt = randomBytes(16);
  const key = await derive(password, salt, 64, COST);
  return `scrypt$32768$8$3$${salt.toString('base64url')}$${key.toString('base64url')}`;
}

function parseVerifier(value) {
  const fields = typeof value === 'string' && value.match(/^scrypt\$32768\$8\$3\$([A-Za-z0-9_-]{22})\$([A-Za-z0-9_-]{86})$/);
  if (!fields) return null;
  const salt = Buffer.from(fields[1], 'base64url');
  const key = Buffer.from(fields[2], 'base64url');
  return salt.length === 16 && key.length === 64 && salt.toString('base64url') === fields[1] && key.toString('base64url') === fields[2] ? { salt, key } : null;
}

export function dashboardConfigured(passwordHash) {
  return Boolean(parseVerifier(passwordHash));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let bytes = 0;
    const chunks = [];
    const fail = status => { finish(); req.resume(); reject({ status }); };
    const data = chunk => {
      bytes += chunk.length;
      if (bytes > MAX_BODY) return fail(413);
      chunks.push(chunk);
    };
    const ended = () => {
      finish();
      try {
        const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        if (!body || typeof body !== 'object' || Array.isArray(body)) throw Error();
        resolve(body);
      } catch { reject({ status: 400 }); }
    };
    const failed = () => { finish(); reject({ status: 400 }); };
    const timer = setTimeout(() => fail(408), 5000).unref();
    function finish() {
      clearTimeout(timer);
      req.off('data', data); req.off('end', ended); req.off('aborted', failed);
    }
    req.on('data', data); req.once('end', ended); req.once('error', failed); req.once('aborted', failed);
  });
}

/** Routes only owner requests. Sessions and login budgets are private to this process. */
export function createDashboardAccess({ passwordHash, origins = [], getReport } = {}) {
  const verifier = parseVerifier(passwordHash);
  const trusted = new Set((Array.isArray(origins) ? origins : []).filter(value => {
    try {
      const url = new URL(value);
      return url.origin === value && (url.protocol === 'https:' || (process.env.NODE_ENV !== 'production' && url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname)));
    } catch { return false; }
  }));
  const sessions = new Map(), attempts = new Map();
  let verifying = false;

  const prune = now => {
    for (const [key, expires] of sessions) if (expires <= now) sessions.delete(key);
    for (const [key, entry] of attempts) if (entry.until <= now) attempts.delete(key);
  };
  function localHttp(req) {
    const local = ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(req.socket.remoteAddress);
    return local && trusted.has(`http://${req.headers.host}`);
  }
  const cookieName = req => localHttp(req) ? 'samia-dashboard-dev' : '__Host-samia-dashboard';
  function token(req) {
    const prefix = `${cookieName(req)}=`;
    const matches = String(req.headers.cookie || '').split(';').map(part => part.trim()).filter(part => part.startsWith(prefix));
    const value = matches.length === 1 && matches[0].slice(prefix.length);
    return typeof value === 'string' && /^[A-Za-z0-9_-]{43}$/.test(value) ? digest(value) : null;
  }
  function cookie(req, value, maxAge) {
    return `${cookieName(req)}=${value}; Path=/; Max-Age=${maxAge}; HttpOnly; SameSite=Strict${localHttp(req) ? '' : '; Secure'}`;
  }
  function reply(res, status, value, headers = {}) {
    const body = JSON.stringify(value);
    res.writeHead(status, {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'private, no-store, max-age=0',
      pragma: 'no-cache', expires: '0', vary: 'Cookie, Origin',
      'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer',
      'cross-origin-resource-policy': 'same-origin', ...headers,
    });
    res.end(body);
  }
  const error = (res, status, message, headers) => reply(res, status, { error: message }, headers);

  return async function handle(req, res, pathname) {
    if (!pathname.startsWith('/api/dashboard/')) return false;
    prune(Date.now());
    if (!verifier || !trusted.size || typeof getReport !== 'function') {
      error(res, 503, 'The dashboard is not configured.');
      return true;
    }
    const route = pathname.slice('/api/dashboard/'.length);
    const method = route === 'stats' ? 'GET' : 'POST';
    if (!['login', 'logout', 'stats'].includes(route)) { error(res, 404, 'Not found.'); return true; }
    if (req.method !== method) { error(res, 405, 'Method not allowed.', { allow: method }); return true; }
    const origin = req.headers.origin;
    if (req.headers['sec-fetch-site'] === 'cross-site' || (origin && !trusted.has(origin)) || (method === 'POST' && !trusted.has(origin))) {
      error(res, 403, 'Open the dashboard on its own website.');
      return true;
    }
    if (route === 'stats') {
      const key = token(req);
      if (!key || !sessions.has(key)) error(res, 401, 'Please sign in.');
      else {
        try {
          const report = getReport();
          if (!report || typeof report !== 'object' || Array.isArray(report) || typeof report.then === 'function') throw Error();
          reply(res, 200, report);
        }
        catch { error(res, 503, 'Statistics are temporarily unavailable.'); }
      }
      return true;
    }
    if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] || '')) {
      error(res, 415, 'Send a JSON request.'); return true;
    }
    if (route === 'login') {
      const key = digest(req.socket.remoteAddress || 'unknown');
      const budget = attempts.get(key) || { count: 0, until: Date.now() + ATTEMPT_MS };
      if (verifying || budget.count >= 8 || (!attempts.has(key) && attempts.size >= 1024)) {
        const wait = verifying ? 1 : Math.max(1, Math.ceil((budget.until - Date.now()) / 1000));
        error(res, 429, 'Please wait before trying again.', { 'retry-after': String(wait) }); return true;
      }
      budget.count++; attempts.set(key, budget);
    }
    let body;
    try { body = await readJson(req); }
    catch (err) { error(res, err.status || 400, err.status === 413 ? 'Request too large.' : 'Invalid request.'); return true; }
    if (route === 'logout') {
      const key = token(req);
      if (!key || !sessions.has(key)) { error(res, 401, 'Please sign in.'); return true; }
      sessions.delete(key);
      reply(res, 200, { ok: true }, { 'set-cookie': cookie(req, '', 0) });
      return true;
    }
    // Recheck after reading the body so simultaneous requests cannot fill scrypt's worker queue.
    if (verifying) { error(res, 429, 'Please wait before trying again.', { 'retry-after': '1' }); return true; }
    if (!validPassword(body.password)) { error(res, 401, 'Password not recognized.'); return true; }
    verifying = true;
    try {
      const key = await derive(body.password, verifier.salt, 64, COST);
      if (!timingSafeEqual(key, verifier.key)) { error(res, 401, 'Password not recognized.'); return true; }
      const previous = token(req);
      if (previous) sessions.delete(previous);
      if (sessions.size >= 32) sessions.delete(sessions.keys().next().value);
      const value = randomBytes(32).toString('base64url');
      sessions.set(digest(value), Date.now() + SESSION_MS);
      reply(res, 200, { ok: true }, { 'set-cookie': cookie(req, value, SESSION_MS / 1000) });
    } catch { error(res, 503, 'Sign-in is temporarily unavailable.'); }
    finally { verifying = false; }
    return true;
  };
}
