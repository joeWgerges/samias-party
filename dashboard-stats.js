import { createHash } from 'node:crypto';
import { isPictureGame } from './public/picture-catalog.js';
import { GAMES } from './game.js';
import { dashboardHistory, RETENTION_DAYS, RETENTION_MS } from './dashboard-history.js';

const IDLE_MS = 5 * 60_000;
const MAX_GAMES = 40;
const breakPhases = new Set(['result', 'tally', 'roundEnd', 'roundend', 'pullend', 'missionEnd']);
const roomId = room => createHash('sha256').update('party-activity:' + room.hostDigest).digest('hex').slice(0, 32);

function finished(scene) {
  return scene.phase === 'results' ||
    (['result', 'tally'].includes(scene.phase) && scene.round === scene.rounds);
}

function phaseOf(scene) {
  if (scene.type === 'finale' || finished(scene)) return 'results';
  if (!Object.hasOwn(GAMES, scene.type)) return 'lobby';
  if (scene.paused) return 'paused';
  if (breakPhases.has(scene.phase) || (scene.phase === 'reveal' && ['joes', 'clues'].includes(scene.type))) return 'between';
  return 'playing';
}

// A latecomer waiting for the next round isn't playing yet. Count participants
// once per room, even when two devices hand off the same seat.
function inRound(scene, id) {
  if (isPictureGame(scene.type)) return scene.roster.includes(id);
  switch (scene.type) {
    case 'race': return scene.runners.has(id);
    case 'snow': return scene.fighters.has(id);
    case 'slice': case 'trivia': return scene.runs.has(id);
    case 'flick': return scene.spots.has(id);
    case 'impostor': return scene.order.includes(id);
    case 'wordle': return scene.boards.has(id);
    case 'charades': case 'tug': return scene.teams.some(team => team.ids.includes(id));
    case 'sketch': return scene.phase === 'vote' || scene.drawings.has(id);
    case 'whispers': case 'rescue': return scene.roster.includes(id);
    case 'present': case 'joes': return scene.participants.includes(id);
    case 'clues': return scene.ids.includes(id);
    case 'duel': return true; // onlookers can join in by predicting the winner
    default: return false;
  }
}

// Ownership is a digest of a private, random room identity, never its reusable
// four-letter invitation. The same room keeps its history across server boots.
export async function createDashboardStats({ store, secret, now = Date.now }) {
  const archive = await dashboardHistory({ store, secret, now });
  const entries = new Map();
  let partial = false;
  for (const [id, data] of archive.records) {
    // A prior process disappeared mid-game. Stop at its last checkpoint,
    // never add the time that the server spent asleep to the next session.
    const last = data.games[0];
    if (last && last.endedAt == null) last.endedAt = data.lastSeenAt;
    entries.set(id, { id, data });
  }
  archive.records.clear();

  function advance(entry, at) {
    if (entry.status === 'playing') {
      const until = Math.min(at, entry.inputAt + IDLE_MS);
      const elapsed = Math.max(0, until - entry.sampleAt);
      if (elapsed) {
        const { data } = entry;
        data.playMs += elapsed;
        data.lastSeenAt = Math.max(data.lastSeenAt, until);
        data.games[0].playMs += elapsed;
        for (const p of data.players) if (entry.playing.has(p.seat)) p.playMs += elapsed;
      }
    }
    entry.sampleAt = at;
  }

  function observe(room, event = 'change') {
    const id = room.activityId ??= roomId(room);
    const { party } = room;
    const at = now();
    let entry = entries.get(id);
    if (!entry && !party.players.size) return;
    if (!entry) {
      const legacy = event === 'restore';
      entry = { id, data: { firstSeenAt: legacy ? null : at, lastSeenAt: legacy ? room.activeAt : at,
        playMs: legacy ? null : 0, gamesStarted: 0, players: [], games: [] } };
      entries.set(id, entry);
    }
    const { data } = entry;
    advance(entry, at);
    const scene = party.scene;
    const game = Object.hasOwn(GAMES, scene.type) ? scene.type : null;
    const phase = phaseOf(scene);
    const current = data.games[0];
    const closing = event === 'close';
    const start = event === 'begin' && game;
    if (current && current.endedAt == null && (closing || start || !game || phase === 'results')) current.endedAt = at;
    if (start) {
      data.gamesStarted++;
      data.playMs ??= 0;
      data.games.unshift({ game, startedAt: at, endedAt: null, playMs: 0 });
      data.games.length = Math.min(data.games.length, MAX_GAMES);
    }
    const online = new Set(), playing = new Set();
    const previous = new Map(data.players.map(p => [p.seat, p]));
    let rosterChanged = party.players.size !== previous.size;
    data.players = [...party.players.values()].map(({ id: seat, name, score, connected }) => {
      const existing = previous.get(seat);
      if (!existing || existing.name !== name || existing.score !== score) rosterChanged = true;
      if (connected && !closing) {
        online.add(seat);
        if (phase === 'playing' && inRound(scene, seat)) playing.add(seat);
      }
      const playMs = existing ? existing.playMs : data.playMs == null && event === 'restore' ? null : 0;
      return { seat, name, score, playMs: playing.has(seat) ? playMs ?? 0 : playMs };
    });
    const connectedChanged = online.size !== (entry.online?.size ?? 0) || [...online].some(seat => !entry.online?.has(seat));
    if (start || connectedChanged || event === 'input') entry.inputAt = at;
    const status = !online.size ? 'saved' : phase === 'playing' && (!playing.size ||
      !data.games[0] || data.games[0].endedAt != null || at - entry.inputAt >= IDLE_MS) ? 'idle' : phase;
    const changed = rosterChanged || connectedChanged || start || (entry.status && entry.status !== status);
    if (event !== 'restore' && (online.size || entry.online?.size) && (changed || event === 'input')) data.lastSeenAt = at;
    if (event === 'restore') data.lastSeenAt = Math.max(data.lastSeenAt, room.activeAt);
    Object.assign(entry, { room: closing ? null : room, status, game, online, playing });
    if (changed || (event === 'checkpoint' && status === 'playing')) archive.save(id, data);
  }

  function input(room) {
    // Synchronization pings and dashboard reads are never game input.
    const entry = entries.get(room.activityId);
    if (!entry || !entry.online.size) return;
    const at = now();
    if (entry.status === 'idle' || at - entry.inputAt >= IDLE_MS) {
      observe(room, 'input');
    } else {
      entry.inputAt = at;
      entry.data.lastSeenAt = at;
    }
  }

  function checkpoint() {
    const at = now();
    for (const [id, entry] of entries) {
      if (entry.room && entry.status === 'playing') observe(entry.room, 'checkpoint');
      if (!entry.room && at - entry.data.lastSeenAt >= RETENTION_MS) {
        entries.delete(id);
        archive.forget(id);
      }
    }
    return archive.drain();
  }

  function report() {
    const at = now();
    const summary = { familiesPlaying: 0, playersOnline: 0, gamesStarted: 0, playMs: 0 };
    const rooms = [];
    const labels = new Set();
    for (const { id, data, room, status, game, online, playing, inputAt, sampleAt } of entries.values()) {
      if (!data.players.length || at - data.lastSeenAt >= RETENTION_MS) continue;
      const elapsed = status === 'playing' ? Math.max(0, Math.min(at, inputAt + IDLE_MS) - sampleAt) : 0;
      const state = status === 'playing' && at - inputAt >= IDLE_MS ? 'idle' : status ?? 'saved';
      const playMs = data.playMs == null ? null : data.playMs + elapsed;
      const players = data.players.map(p => ({
        name: p.name, score: p.score, online: !!online?.has(p.seat),
        playMs: p.playMs == null ? null : p.playMs + (playing?.has(p.seat) ? elapsed : 0),
      }));
      const games = data.games.map(({ game, startedAt, endedAt, playMs }, i) => ({
        game, startedAt, endedAt, playMs: playMs + (i === 0 ? elapsed : 0),
      }));
      let length = 6;
      while (labels.has(id.slice(0, length))) length += 2;
      const label = id.slice(0, length);
      labels.add(label);
      rooms.push({
        id: label.toUpperCase(), status: state, game: state === 'saved' ? null : game,
        firstSeenAt: data.firstSeenAt, lastSeenAt: elapsed ? sampleAt + elapsed : data.lastSeenAt,
        scoreStatus: room ? room.scores?.status ?? 'memory' : 'archived',
        gamesStarted: data.gamesStarted, playMs, players, games,
      });
      if (state === 'playing') summary.familiesPlaying++;
      summary.playersOnline += online?.size ?? 0;
      summary.gamesStarted += data.gamesStarted;
      summary.playMs += playMs ?? 0;
    }
    const order = { playing: 0, paused: 1, between: 2, lobby: 3, results: 4, idle: 5, saved: 6 };
    rooms.sort((a, b) => order[a.status] - order[b.status] || b.lastSeenAt - a.lastSeenAt);
    return { generatedAt: at, retentionDays: RETENTION_DAYS, historyStatus: partial ? 'partial' : archive.status, summary, rooms };
  }

  // A malformed historical row or an unfamiliar game phase must never
  // interrupt a running game or its separate score-saving path.
  function optional(fn) {
    return (...args) => {
      try { return fn(...args); }
      catch { partial = true; }
    };
  }
  return { observe: optional(observe), input: optional(input), report, checkpoint: optional(checkpoint), drain: archive.drain };
}
