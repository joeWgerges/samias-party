import { scoreCodec } from './score-store.js';

export const RETENTION_DAYS = 30;
export const RETENTION_MS = RETENTION_DAYS * 86_400_000;
const PREFIX = 'samia:activity:v1:';
// Leave room for actual game saves on the shared, free cache. Never evict
// another family's score to make room for analytics.
const MAX_RECORDS = 500;

/** A separate, encrypted, best-effort archive. Nothing here writes a room key. */
export async function dashboardHistory({ store, secret, now = Date.now }) {
  const saved = new Map(), pending = new Map(), writes = new Map(), records = new Map();
  let partial = false, retrying = false;
  const codec = id => scoreCodec(secret, PREFIX + id);
  if (store) {
    try {
      for (const [key, value] of await store.list(PREFIX)) {
        const id = key.slice(PREFIX.length);
        try {
          if (!/^[0-9a-f]{32}$/.test(id)) throw Error();
          const data = codec(id).decode(value);
          if (!Number.isFinite(data.lastSeenAt) || !Array.isArray(data.players) ||
              !Array.isArray(data.games) || data.players.length > 24 || data.games.length > 40 ||
              !Number.isSafeInteger(data.gamesStarted) || !(data.playMs === null || Number.isFinite(data.playMs)) ||
              !data.players.every(p => p && typeof p.name === 'string' && typeof p.seat === 'string' && Number.isFinite(p.score)) ||
              !data.games.every(g => g && typeof g.game === 'string' && Number.isFinite(g.startedAt) && Number.isFinite(g.playMs))) throw Error();
          if (data.lastSeenAt + RETENTION_MS <= now()) continue;
          saved.set(id, value);
          records.set(id, data);
        } catch { partial = true; }
      }
    } catch { partial = true; }
  }

  // At most one outstanding write and one coalesced update per room. Compare
  // with the last acknowledged value so a retiring process cannot overwrite a
  // newer record. A missing acknowledgement can be retried with the same bytes.
  function flush(id) {
    if (writes.has(id)) return writes.get(id);
    const task = (async () => {
      while (pending.has(id)) {
        const next = pending.get(id);
        const previous = saved.get(id);
        const ttl = Math.max(1, next.expiresAt - now());
        if (!await store.write(PREFIX + id, previous, next.blob, ttl)) {
          const current = await store.read(PREFIX + id);
          if (current && current !== next.blob) {
            const remote = codec(id).decode(current);
            // After a rolling restart the retiring process can finish a
            // checkpoint between our initial read and the first real join.
            if (remote.lastSeenAt > next.seen || remote.playMs > next.playMs ||
                remote.gamesStarted > next.count) {
              partial = true;
              pending.delete(id);
              break;
            }
          }
          if (current !== next.blob && !await store.write(PREFIX + id, current, next.blob, ttl)) throw Error();
        }
        saved.set(id, next.blob);
        if (pending.get(id) === next) pending.delete(id);
      }
    })().catch(() => { retrying = true; }).finally(() => {
      writes.delete(id);
      if (!pending.size) retrying = false;
    });
    writes.set(id, task);
    return task;
  }

  function save(id, data) {
    if (!store) return;
    if (!saved.has(id) && !pending.has(id) && saved.size + pending.size >= MAX_RECORDS) {
      partial = true;
      return;
    }
    try {
      const blob = codec(id).encode(data);
      pending.set(id, { blob, expiresAt: data.lastSeenAt + RETENTION_MS, seen: data.lastSeenAt,
        count: data.gamesStarted, playMs: data.playMs });
      void flush(id);
    } catch { partial = true; }
  }

  return {
    records, save,
    get status() { return !store ? 'memory' : retrying ? 'retrying' : partial ? 'partial' : 'saved'; },
    forget(id) { saved.delete(id); pending.delete(id); },
    async drain() { await Promise.all([...pending.keys()].map(flush)); },
  };
}
