import { shuffle } from './util.js';
import { SNACKS } from './public/picture-snack-data.js';

const ROUND_MS = { family: { study: 8500, blackout: 2000, guess: 20000 }, kids: { study: 12000, blackout: 2200, guess: 26000 } };
const connected = (p, s) => s.roster.filter((id) => p.players.get(id)?.connected);

function beginRound(p, mode, round, rounds, previousTray = []) {
  const roster = p.online().map(({ id }) => id);
  if (roster.length < 2) return p.pictureFinish();
  const traySize = mode === 'kids' ? Math.min(4, round + 2) : Math.min(7, round + 3);
  // Change most of the food each round while retaining enough variety for
  // six believable options when two items disappear.
  const fresh = shuffle(SNACKS.map(({ id }) => id).filter((id) => !previousTray.includes(id)));
  const tray = shuffle([...fresh, ...shuffle(previousTray)].slice(0, traySize));
  const missingCount = mode === 'family' && round >= 4 ? 2 : 1;
  const missing = shuffle(tray).slice(0, missingCount);
  const remaining = shuffle(tray.filter((id) => !missing.includes(id)));
  const decoys = shuffle(SNACKS.map(({ id }) => id).filter((id) => !tray.includes(id))).slice(0, mode === 'kids' ? 2 : missingCount === 2 ? 4 : 3);
  const options = shuffle([...missing, ...decoys]);
  p.pictureGo({
    type: 'snack', phase: 'study', mode, round, rounds, roster,
    tray, missing, missingCount, remaining, options, picks: new Map(), gains: {},
  }, ROUND_MS[mode].study, 'Lights out');
}

function reveal(p) {
  const s = p.scene;
  if (s.type !== 'snack' || s.phase !== 'guess') return;
  const gains = {};
  const right = {};
  for (const id of s.roster) {
    if (!p.players.has(id)) continue;
    // Unfinished guesses can still earn credit for the pictures they chose.
    const matches = (s.picks.get(id) ?? []).filter((choice) => s.missing.includes(choice)).length;
    right[id] = matches;
    gains[id] = matches * 100;
    if (gains[id] > 0) p.picturePoints(id, gains[id]);
  }
  p.pictureGo({ ...s, phase: 'roundEnd', gains, right }, 6500, s.round < s.rounds ? 'Next tray' : 'See the stars');
}

export const snackGame = {
  start(p, mode) {
    mode = mode === 'kids' ? 'kids' : 'family';
    beginRound(p, mode, 1, mode === 'kids' ? 4 : 5);
  },

  next(p) {
    const s = p.scene;
    if (s.type !== 'snack') return;
    if (s.phase === 'study') return p.pictureGo({ ...s, phase: 'blackout' }, ROUND_MS[s.mode].blackout, 'Show the tray');
    if (s.phase === 'blackout') return p.pictureGo({ ...s, phase: 'guess' }, ROUND_MS[s.mode].guess, 'Show the snacks');
    if (s.phase === 'guess') return reveal(p);
    if (s.phase === 'roundEnd') {
      if (s.round >= s.rounds) return p.pictureFinish();
      return beginRound(p, s.mode, s.round + 1, s.rounds, s.tray);
    }
  },

  act(p, id, msg) {
    const s = p.scene;
    if (s.type !== 'snack' || s.phase !== 'guess' || s.paused || !s.roster.includes(id) || !p.players.get(id)?.connected) return;
    if (typeof msg.choice !== 'string' || !s.options.includes(msg.choice)) return;
    const old = s.picks.get(id) ?? [];
    if (old.length >= s.missingCount || old.includes(msg.choice)) return;
    s.picks.set(id, [...old, msg.choice]);
    p.changed();
    snackGame.waiting(p);
  },

  waiting(p) {
    const s = p.scene;
    if (s.type !== 'snack' || s.phase !== 'guess' || s.paused) return;
    const online = connected(p, s);
    if (online.length && online.every((id) => (s.picks.get(id)?.length ?? 0) >= s.missingCount)) reveal(p);
  },

  view(p, viewer) {
    const s = p.scene;
    if (s.type !== 'snack') return {};
    const mine = s.picks.get(viewer) ?? [];
    const online = connected(p, s);
    const base = {
      missingCount: s.missingCount,
      tray: s.phase === 'study' || s.phase === 'roundEnd' ? [...s.tray] : s.phase === 'guess' ? [...s.remaining] : [],
      options: s.phase === 'guess' || s.phase === 'roundEnd' ? [...s.options] : [],
      picked: [...mine],
      answered: online.filter((id) => (s.picks.get(id)?.length ?? 0) >= s.missingCount).length,
      total: online.length,
    };
    if (s.phase === 'roundEnd') {
      base.missing = [...s.missing];
      base.gains = { ...s.gains };
      base.right = { ...s.right };
      base.picks = Object.fromEntries([...s.picks].map(([id, choices]) => [id, [...choices]]));
    }
    return base;
  },
};
