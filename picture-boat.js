import { shuffle } from './util.js';

const ANIMALS = { 1: 'goose', 2: 'penguin', 3: 'camel' };
const CHOOSE_MS = { family: 22_000, kids: 30_000 };
const RESCUE_MS = { family: 18_000, kids: 25_000 };
const SIDES = new Set(['left', 'right']);

// Build from groups that balance exactly. Every party, even a group of
// two or three, meets the camel by the third Family round.
function roundAnimals(roster, round, mode) {
  const weights = [];
  const heavy = mode === 'family' && round >= 3;
  if (roster.length % 2) weights.push(...(heavy ? [3, 2, 1] : [2, 1, 1]));
  else if (heavy && round === 3 && roster.length >= 4) weights.push(3, 1, 1, 1);
  while (weights.length < roster.length) {
    const weight = mode === 'kids' || round === 1 ? 1
      : weights.length === 0 ? Math.min(round, 3) : 1 + Math.floor(Math.random() * Math.min(round, 3));
    weights.push(weight, weight);
  }
  return shuffle(weights).map((weight, i) => ({ id: roster[i], animal: ANIMALS[weight], weight }));
}

function beginRound(p, previous, round) {
  const roster = p.online().map(player => player.id);
  if (roster.length < 2 || round > previous.rounds) return p.pictureFinish();
  p.pictureGo({
    type: 'boat', mode: previous.mode, phase: 'choose', round, rounds: previous.rounds,
    roster, animals: roundAnimals(roster, round, previous.mode), picks: new Map(),
    rescues: new Map(), usedRescue: false, balanced: false,
  }, CHOOSE_MS[previous.mode], 'Reveal the boat');
}

function positions(p, s, picks) {
  return s.animals.filter(animal => p.players.has(animal.id) && picks.has(animal.id))
    .map(animal => ({ ...animal, side: picks.get(animal.id) }));
}

function weigh(rows) {
  const left = rows.filter(row => row.side === 'left').reduce((n, row) => n + row.weight, 0);
  const right = rows.filter(row => row.side === 'right').reduce((n, row) => n + row.weight, 0);
  return { left, right, balanced: rows.length >= 2 && left === right };
}

function reveal(p) {
  const s = p.scene;
  const rows = positions(p, s, s.picks);
  const weights = weigh(rows);
  p.pictureGo({ ...s, phase: 'reveal', rows, ...weights }, 3_500, weights.balanced ? 'See the stars' : 'Rescue the boat');
}

function finishRound(p, rescued = false) {
  const s = p.scene;
  const finalPicks = new Map(s.picks);
  if (rescued) for (const [id, side] of s.rescues) if (finalPicks.has(id)) finalPicks.set(id, side);
  const rows = positions(p, s, finalPicks);
  const weights = weigh(rows);
  const earned = weights.balanced ? rows.map(row => row.id) : [];
  for (const id of earned) p.picturePoints(id, 100);
  p.pictureGo({ ...s, phase: 'roundEnd', rows, ...weights, earned, usedRescue: rescued }, 6_000, s.round < s.rounds ? 'Next boat' : 'See the winners');
}

export const boatGame = {
  start(p, mode = 'family') {
    const selected = mode === 'kids' ? 'kids' : 'family';
    beginRound(p, { mode: selected, rounds: selected === 'kids' ? 4 : 5 }, 1);
  },
  next(p) {
    const s = p.scene;
    if (s.type !== 'boat' || s.paused) return;
    if (s.phase === 'choose') return reveal(p);
    if (s.phase === 'reveal') {
      if (s.balanced) return finishRound(p);
      if (!s.rows.length) return finishRound(p);
      return p.pictureGo({ ...s, phase: 'rescue', usedRescue: true, rescues: new Map() }, RESCUE_MS[s.mode], 'Reveal the rescue');
    }
    if (s.phase === 'rescue') return finishRound(p, true);
    if (s.phase === 'roundEnd') return beginRound(p, s, s.round + 1);
  },
  act(p, id, msg) {
    const s = p.scene;
    if (s.type !== 'boat' || !s.roster.includes(id) || !SIDES.has(msg.choice)) return;
    if (s.phase === 'choose') {
      if (s.picks.has(id)) return;
      s.picks.set(id, msg.choice);
    } else if (s.phase === 'rescue') {
      if (!s.picks.has(id) || s.rescues.has(id)) return;
      s.rescues.set(id, msg.choice);
    } else return;
    p.changed();
    p.checkWaiting();
  },
  waiting(p) {
    const s = p.scene;
    if (s.type !== 'boat' || s.paused || !['choose', 'rescue'].includes(s.phase)) return;
    const choosing = s.roster.filter(id => p.players.get(id)?.connected && (s.phase !== 'rescue' || s.picks.has(id)));
    const choices = s.phase === 'rescue' ? s.rescues : s.picks;
    if (choosing.length && choosing.every(id => choices.has(id))) boatGame.next(p);
  },
  view(p, viewer) {
    const s = p.scene;
    const mine = s.animals.find(animal => animal.id === viewer);
    const revealed = ['reveal', 'rescue', 'roundEnd'].includes(s.phase);
    const rescue = s.phase === 'rescue';
    const choices = rescue ? s.rescues : s.picks;
    return {
      animals: s.animals.map(animal => ({ ...animal })),
      decided: s.roster.filter(id => p.players.get(id)?.connected && choices.has(id)).length,
      expected: s.roster.filter(id => p.players.get(id)?.connected && (!rescue || s.picks.has(id))).length,
      mine: mine ? { ...mine, eligible: !rescue || s.picks.has(viewer), choice: choices.get(viewer) ?? null, initial: revealed ? s.picks.get(viewer) ?? null : null } : null,
      rows: revealed ? s.rows.map(row => ({ ...row })) : [],
      left: revealed ? s.left : null, right: revealed ? s.right : null,
      balanced: revealed ? s.balanced : null, usedRescue: s.usedRescue,
      earned: s.phase === 'roundEnd' ? [...s.earned] : [],
    };
  },
};
