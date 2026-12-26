import { ECHO_NOTES, echoListenMs } from './public/picture-echo-data.js';
import { shuffle } from './util.js';

const validNote = value => Number.isInteger(value) && value >= 0 && value < ECHO_NOTES.length;
const live = (p, ids) => ids.filter(id => p.players.get(id)?.connected);

function beginRound(p, previous, round) {
  const roster = p.online().map(player => player.id);
  if (roster.length < 2 || round > previous.rounds) return p.pictureFinish();
  const counts = { ...previous.leaderCounts };
  const order = [...previous.leaderOrder.filter(id => roster.includes(id)), ...shuffle(roster.filter(id => !previous.leaderOrder.includes(id)))];
  const least = Math.min(...order.map(id => counts[id] ?? 0));
  const leader = order.find(id => (counts[id] ?? 0) === least);
  counts[leader] = (counts[leader] ?? 0) + 1;
  const length = previous.length + (previous.perfect ? 1 : 0);
  const s = {
    type: 'echo', phase: 'create', mode: previous.mode, round, rounds: previous.rounds,
    roster, leader, leaderOrder: order, leaderCounts: counts,
    length: Math.min(length, previous.mode === 'kids' ? 4 : 5),
    tempoMs: previous.mode === 'kids' ? 1250 : 1000,
    pattern: [], composed: false, drafts: new Map(), answers: new Map(),
    gains: {}, grades: {}, perfect: false, skipped: false,
  };
  p.pictureGo(s, s.mode === 'kids' ? 36_000 : 26_000, 'Play the tune');
}

function listen(p) {
  const s = p.scene;
  if (s.pattern.length !== s.length) return reveal(p, true);
  const listenMs = echoListenMs(s.length, s.tempoMs);
  p.pictureGo({ ...s, phase: 'listen', composed: true, listenMs }, listenMs);
}

function copy(p) {
  const s = p.scene;
  p.pictureGo({ ...s, phase: 'copy' }, s.mode === 'kids' ? 35_000 : 25_000, 'Show the tune');
  echoGame.waiting(p);
}

function reveal(p, skipped = false) {
  const s = p.scene;
  if (s.phase === 'roundEnd' || s.phase === 'results') return;
  const gains = {};
  const grades = {};
  const followers = s.roster.filter(id => id !== s.leader);
  if (!skipped && s.composed) {
    for (const id of followers) {
      const answer = s.answers.get(id);
      if (!answer || answer.length !== s.length || !p.players.has(id)) continue;
      const matches = answer.map((note, i) => note === s.pattern[i]);
      const hits = matches.filter(Boolean).length;
      const points = hits === s.length ? 100 : Math.floor(60 * hits / s.length);
      gains[id] = points;
      grades[id] = { matches, perfect: hits === s.length, answer };
    }
    // Making the tune earns a turn's points when another player echoes it.
    if (Object.keys(grades).length && p.players.has(s.leader)) gains[s.leader] = 100;
  }
  const perfect = !skipped && followers.length > 0 && followers.every(id => grades[id]?.perfect);
  for (const [id, points] of Object.entries(gains)) if (points > 0) p.picturePoints(id, points);
  p.pictureGo({ ...s, phase: 'roundEnd', gains, grades, perfect, skipped }, 6500);
}

export const echoGame = {
  start(p, mode = 'family') {
    const roster = p.online().map(player => player.id);
    beginRound(p, {
      mode: mode === 'kids' ? 'kids' : 'family', rounds: mode === 'kids' ? 4 : 6,
      length: mode === 'kids' ? 2 : 3, leaderCounts: {}, leaderOrder: shuffle(roster), perfect: false,
    }, 1);
  },

  next(p) {
    const s = p.scene;
    if (s.type !== 'echo' || s.paused) return;
    if (s.phase === 'create') return listen(p);
    if (s.phase === 'listen') return copy(p);
    if (s.phase === 'copy') return reveal(p);
    if (s.phase === 'roundEnd') return beginRound(p, s, s.round + 1);
  },

  act(p, id, msg) {
    const s = p.scene;
    if (s.type !== 'echo' || s.paused || !s.roster.includes(id) || !p.players.get(id)?.connected) return;
    if (s.phase !== 'create' && s.phase !== 'copy') return;
    const creating = s.phase === 'create';
    if (creating !== (id === s.leader) || (!creating && s.answers.has(id))) return;
    const draft = creating ? s.pattern : s.drafts.get(id) ?? [];
    if (msg.action === 'undo') {
      if (!draft.length) return;
      draft.pop();
    } else if (msg.action === 'submit') {
      if (draft.length !== s.length) return;
      if (creating) return listen(p);
      s.answers.set(id, [...draft]);
    } else {
      if (!validNote(msg.choice) || draft.length >= s.length) return;
      draft.push(msg.choice);
    }
    if (!creating) s.drafts.set(id, draft);
    p.changed();
    echoGame.waiting(p);
  },

  waiting(p) {
    const s = p.scene;
    if (s.type !== 'echo' || s.paused) return;
    if (s.phase === 'create' && !p.players.get(s.leader)?.connected) return reveal(p, true);
    if (s.phase === 'copy') {
      const followers = live(p, s.roster.filter(id => id !== s.leader));
      if (followers.every(id => s.answers.has(id))) return reveal(p);
    }
  },

  view(p, viewer) {
    const s = p.scene;
    const host = viewer === 'host';
    const leader = viewer === s.leader;
    const revealed = s.phase === 'roundEnd';
    const intentionalPlayback = s.phase === 'listen';
    const ownDraft = s.phase === 'create' ? leader ? s.pattern : [] : s.drafts.get(viewer) ?? [];
    return {
      leader: s.leader, length: s.length, tempoMs: s.tempoMs, listenMs: s.listenMs,
      answered: s.answers.size, total: s.roster.filter(id => id !== s.leader).length,
      // Other phones never receive private drafts or submitted answers.
      ...(!host && { draft: [...ownDraft], submitted: s.answers.has(viewer) }),
      ...((revealed || intentionalPlayback) && { pattern: [...s.pattern] }),
      ...(s.phase === 'create' && { composedCount: s.pattern.length }),
      ...(revealed && {
        gains: { ...s.gains }, perfect: s.perfect, skipped: s.skipped,
        ...(!host && { grade: s.grades[viewer] ?? null }),
        resultRows: s.roster.map(id => ({ id, points: s.gains[id] ?? 0, leader: id === s.leader, perfect: !!s.grades[id]?.perfect, answered: !!s.grades[id] })),
      }),
    };
  },
};
