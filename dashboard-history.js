import { MAX_PLAYERS } from './public/room-limits.js';
import { scoreCodec } from './score-store.js';

export const RETENTION_DAYS = 30;
export const RETENTION_MS = RETENTION_DAYS * 86_400_000;
const PREFIX = 'samia:activity:v1:';
// Leave room for actual game saves on the shared, free cache. Never evict
// another family's score to make room for analytics.
const MAX_RECORDS = 500;

// A replacement loads the old server's unfinished game as a closed one.
// If its last checkpoint lands late, bring across just the uncounted time
// for that same game and those same seats. The game server owns all scores.
function mergeLastCheckpoint(base, remote, local) {
  const initial = base.games[0], final = remote.games[0];
  if (!initial || initial.endedAt != null || !final || remote.gamesStarted !== base.gamesStarted ||
      initial.game !== final.game || initial.startedAt !== final.startedAt) return false;
  const game = local.games.find(g => g.game === initial.game && g.startedAt === initial.startedAt);
  if (!game || game.endedAt == null || game.playMs !== initial.playMs) return false;
  const delta = final.playMs - initial.playMs;
  if (delta < 0 || !Number.isSafeInteger(delta) || remote.playMs !== base.playMs + delta) return false;
  const durations = new Map(base.players.map(p => [p.seat, p.playMs]));
  const extra = new Map();
  for (const p of remote.players) {
    if (!durations.has(p.seat)) continue;
    const time = p.playMs - durations.get(p.seat);
    if (!Number.isSafeInteger(time) || time < 0 || time > delta) return false;
    extra.set(p.seat, time);
  }
  game.playMs += delta;
  game.endedAt = Math.max(game.endedAt, final.endedAt ?? remote.lastSeenAt);
  local.playMs += delta;
  local.lastSeenAt = Math.max(local.lastSeenAt, remote.lastSeenAt);
  for (const p of local.players) if (extra.get(p.seat)) p.playMs += extra.get(p.seat);
  return true;
}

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
              !Array.isArray(data.games) || data.players.length > MAX_PLAYERS || data.games.length > 40 ||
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
            const latest = pending.get(id);
            if (!latest) return;
            if (previous && mergeLastCheckpoint(codec(id).decode(previous), remote, latest.data)) {
              // Rebase the newest queued snapshot as well. Recheck the
              // observed value before committing and never add time twice.
              saved.set(id, current);
              pending.set(id, pack(id, latest.data));
              continue;
            }
            if (remote.lastSeenAt > next.seen || remote.playMs > next.playMs ||
                remote.gamesStarted > next.count) {
              if (latest !== next) continue;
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

  function pack(id, data) {
    return { data, blob: codec(id).encode(data), expiresAt: data.lastSeenAt + RETENTION_MS,
      seen: data.lastSeenAt, count: data.gamesStarted, playMs: data.playMs };
  }

  function save(id, data) {
    if (!store) return;
    if (!saved.has(id) && !pending.has(id) && saved.size + pending.size >= MAX_RECORDS) {
      partial = true;
      return;
    }
    try {
      pending.set(id, pack(id, data));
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
