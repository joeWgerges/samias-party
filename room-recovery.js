import { createHash } from 'node:crypto';
import { scoreCodec } from './score-store.js';

const activityPrefix = 'samia:activity:v1:';
const roomPrefix = 'samia:room:v1:';
const digest = text => createHash('sha256').update(text).digest('hex');

// A private, time-limited operator instruction is tied to one immutable save
// and one roster. No browser or public API can create a recovery instruction.
// Never infer a correction from high scores: a reset must remain a reset.
export function reconcileScores(snapshot, history, plan, now = Date.now()) {
  if (snapshot.at !== plan.at || now > plan.until || !Number.isSafeInteger(plan.until) ||
      !Number.isSafeInteger(plan.at) || !Number.isSafeInteger(plan.historyAt) ||
      !Number.isSafeInteger(history.lastSeenAt) || history.lastSeenAt < plan.historyAt ||
      history.lastSeenAt < snapshot.at || !Array.isArray(plan.seats) ||
      plan.seats.length !== snapshot.party.players.length || history.players.length !== plan.seats.length ||
      !plan.seats.length || new Set(history.players.map(p => p.seat)).size !== plan.seats.length) return null;
  const result = structuredClone(snapshot);
  const updated = structuredClone(history);
  for (const [i, p] of result.party.players.entries()) {
    const expected = plan.seats[i];
    const row = updated.players.find(v => v.seat === p.id && v.name === p.name);
    if (!row || !expected || expected.nameHash !== digest(p.name) || expected.saved !== p.score ||
        ![p.score, row.score, expected.minimum, expected.base].every(n => Number.isSafeInteger(n) && n >= 0) ||
        expected.saved < expected.base || row.score < expected.minimum || expected.minimum < expected.base) return null;
    const total = row.score + (expected.saved - expected.base);
    if (!Number.isSafeInteger(total) || total < p.score) return null;
    p.score = row.score = total;
  }
  result.at = Math.max(now, plan.at + 1);
  result.activeAt = Math.max(snapshot.activeAt, history.lastSeenAt);
  return { snapshot: result, history: updated };
}

// Compare both original encrypted values in a single Valkey operation. On a
// concurrent update, re-read the two records instead of replacing either.
export async function applyOwnerRecovery({ store, secret, encodedPlan, ttl, verifyOnly = false, now = Date.now }) {
  if (!store || !encodedPlan) return 'off';
  const plan = JSON.parse(Buffer.from(encodedPlan, 'base64url').toString('utf8'));
  if (!/^[0-9a-f]{6,32}$/.test(plan.ref) || !Number.isSafeInteger(plan.at) ||
      !Number.isSafeInteger(plan.until) || now() > plan.until) return 'expired';
  for (let attempt = 0; attempt < 4; attempt++) {
    const matches = [];
    for (const [key, blob] of await store.list(roomPrefix)) {
      const room = scoreCodec(secret, key).decode(blob);
      if (key !== roomPrefix + room.code || room.at !== plan.at) continue;
      const id = digest('party-activity:' + room.hostDigest).slice(0, 32);
      if (id.startsWith(plan.ref)) matches.push({ key, blob, room, activityKey: activityPrefix + id });
    }
    if (!matches.length) return 'not-current';
    if (matches.length !== 1) return 'mismatch';
    const { key, blob, room, activityKey } = matches[0];
    const historyBlob = await store.read(activityKey);
    if (!historyBlob) return 'mismatch';
    const codec = scoreCodec(secret, activityKey);
    const updated = reconcileScores(room, codec.decode(historyBlob), plan, now());
    if (!updated) return 'mismatch';
    const remaining = Math.min(ttl, updated.snapshot.activeAt + ttl - now());
    if (!Number.isSafeInteger(remaining) || remaining < 1) return 'expired';
    if (verifyOnly) return 'verified';
    const changed = await store.recoverPair(key, blob, scoreCodec(secret, key).encode(updated.snapshot),
      activityKey, historyBlob, codec.encode(updated.history), remaining);
    if (changed) return 'applied';
  }
  return 'busy';
}
