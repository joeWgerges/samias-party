import { createCipheriv, createDecipheriv, hkdfSync, randomBytes } from 'node:crypto';
import { createClient } from '@redis/client';
import { isDeepStrictEqual } from 'node:util';

// An instance of the web server can disappear between games. One small record
// per party lives outside it. Never serialize the scene, drawings or answers.
export function scoreCodec(secret, scope) {
  const key = hkdfSync('sha256', secret, 'party-scores-v1', scope, 32);
  return {
    encode(record) {
      const iv = randomBytes(12);
      const cipher = createCipheriv('aes-256-gcm', key, iv);
      const data = Buffer.concat([cipher.update(JSON.stringify(record)), cipher.final()]);
      return Buffer.concat([iv, cipher.getAuthTag(), data]).toString('base64url');
    },
    decode(value) {
      if (typeof value !== 'string' || value.length > 100_000) throw Error('Invalid scoreboard');
      const data = Buffer.from(value, 'base64url');
      const decipher = createDecipheriv('aes-256-gcm', key, data.subarray(0, 12));
      decipher.setAuthTag(data.subarray(12, 28));
      return JSON.parse(Buffer.concat([decipher.update(data.subarray(28)), decipher.final()]).toString());
    },
  };
}

// A disconnect on the retiring instance can refresh a room's expiry after
// startup. Rebase only when the roster, host, seats and score data match.
export function sameScoreData(previous, current) {
  const { at: previousAt, activeAt: previousActivity, ...before } = previous;
  const { at: currentAt, activeAt: currentActivity, ...after } = current;
  return isDeepStrictEqual(before, after);
}

// A delayed write from an old deploy must never replace a more recent score.
// Repeating the same write is safe if a connection dropped after it was saved.
const saveIfCurrent = `
  local value = redis.call('GET', KEYS[1])
  if value and value ~= ARGV[1] and value ~= ARGV[2] then return 0 end
  if ARGV[3] == '0' then redis.call('SET', KEYS[1], ARGV[2])
  else redis.call('SET', KEYS[1], ARGV[2], 'PX', ARGV[3]) end
  return 1
`;

// The activity record and game snapshot must describe the same handoff.
const recoverPair = `
  if redis.call('GET', KEYS[1]) ~= ARGV[1] or redis.call('GET', KEYS[2]) ~= ARGV[3] then return 0 end
  local ttl = redis.call('PTTL', KEYS[2])
  if ttl <= 0 then return 0 end
  redis.call('MSET', KEYS[1], ARGV[2], KEYS[2], ARGV[4])
  redis.call('PEXPIRE', KEYS[1], ARGV[5])
  redis.call('PEXPIRE', KEYS[2], ttl)
  return 1
`;

export async function connectStore(url) {
  if (!url) return null;
  const client = createClient({
    url, disableOfflineQueue: true, commandOptions: { timeout: 5000, rejectInFlight: true },
    socket: { connectTimeout: 5000, reconnectStrategy: n => Math.min(5000, 250 * 2 ** n) },
  });
  let warned = false;
  client.on('error', () => {
    if (!warned) console.error('Score storage unavailable. Retrying.');
    warned = true;
  });
  const listeners = new Set();
  client.on('ready', () => {
    warned = false;
    for (const refresh of listeners) refresh();
  });
  // Wait for storage before accepting joins. A failed read is not an empty room.
  await client.connect();
  return {
    async list(prefix) {
      const rows = new Map();
      for await (const keys of client.scanIterator({ MATCH: prefix + '*', COUNT: 100 })) {
        if (!keys.length) continue;
        const values = await client.mGet(keys);
        keys.forEach((key, i) => { if (values[i]) rows.set(key, values[i]); });
      }
      return rows;
    },
    read: key => client.get(key),
    write: (key, previous, value, ttl) => client.eval(saveIfCurrent, {
      keys: [key], arguments: [previous || '', value, String(ttl)],
    }),
    recoverPair: (key, previous, next, activityKey, priorActivity, nextActivity, ttl) => client.eval(recoverPair, {
      keys: [key, activityKey], arguments: [previous, next, priorActivity, nextActivity, String(ttl)],
    }),
    subscribe(refresh) { listeners.add(refresh); return () => listeners.delete(refresh); },
    close() { if (client.isOpen) client.destroy(); },
  };
}

// Coalesce fast changes while a previous save is in flight. Comparing the
// snapshot without its timestamp avoids a write on every game or drawing tick.
export function trackScores({ store, key, getState, initial = null, ttl = 0, encode = JSON.stringify, decode, onStatus = () => {} }) {
  let saved = initial;
  let latest = initial;
  let lastState = initial ? JSON.stringify(getState()) : null;
  let status = initial ? 'saved' : undefined;
  let writing, retry, pending, closed = false, force = false;
  const update = (next) => {
    if (status === next) return;
    status = next;
    onStatus(status);
  };
  function flush() {
    if (writing) return writing;
    if (closed || !latest || (!force && latest === saved)) return Promise.resolve();
    clearTimeout(retry);
    writing = (async () => {
      while (!closed && (latest !== saved || force)) {
        force = false;
        // After a timeout, the previous command might already have landed.
        // Confirm that exact value before moving to a more recent score.
        const target = pending ??= latest;
        if (!await store.write(key, saved, target, ttl)) {
          const current = saved && decode && await store.read(key);
          if (!current || !sameScoreData(decode(saved), decode(current))) {
            // Different scores, removals and resets must never be overwritten.
            closed = true;
            update('conflict');
            console.error('Score storage changed in another instance. Skipped stale save.');
            return;
          }
          // The second write is conditional too. If a third writer wins, the
          // normal retry path will repeat the comparison against the new value.
          saved = current;
          if (!await store.write(key, current, target, ttl)) throw Error('Concurrent room activity');
        }
        saved = target;
        pending = null;
      }
      update('saved');
    })().catch(() => {
      force = true;
      update('retrying');
      if (!closed) retry = setTimeout(flush, 2500).unref();
    }).finally(() => { writing = null; });
    return writing;
  }
  function refresh() {
    if (closed || !latest) return;
    force = true;
    return flush();
  }
  const unsubscribe = store.subscribe(refresh);
  return {
    get status() { return status; },
    get value() { return latest; },
    changed() {
      if (closed) return;
      const state = getState();
      const next = JSON.stringify(state);
      if (next === lastState) return;
      lastState = next;
      latest = encode({ ...state, at: Date.now() });
      update('saving');
      void flush();
    },
    refresh,
    async stop() {
      unsubscribe();
      clearTimeout(retry);
      await flush();
      closed = true;
      clearTimeout(retry);
    },
  };
}
