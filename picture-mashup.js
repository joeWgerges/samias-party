import { shuffle } from './util.js';
import { MASHUP_ANIMALS, MASHUP_INSTRUMENTS } from './public/picture-mashup-data.js';

const SCORE_PER_SOUND = 50;
const REVEAL_MS = 6500;
const complete = pick => !!pick?.animal && !!pick?.instrument;
const present = (p, ids) => ids.filter(id => p.players.has(id));
const connected = (p, ids) => present(p, ids).filter(id => p.players.get(id).connected);

function startRound(p, previous, round) {
  const roster = p.online().map(player => player.id);
  if (roster.length < 2 || round > previous.rounds) return p.pictureFinish();
  // Every animal/instrument combination is used at most once in one game.
  const pair = previous.deck[round - 1];
  const mode = previous.mode === 'kids' ? 'kids' : 'family';
  const count = mode === 'kids' ? 3 : 5;
  const choice = (bank, answer) => shuffle([
    bank.find(item => item.id === answer),
    ...shuffle(bank.filter(item => item.id !== answer)).slice(0, count - 1),
  ]).map(item => item.id);
  p.pictureGo({
    type: 'mashup', phase: 'listen', mode, round, rounds: previous.rounds,
    roster, deck: previous.deck, pair, picks: new Map(),
    animals: choice(MASHUP_ANIMALS, pair.animal),
    instruments: choice(MASHUP_INSTRUMENTS, pair.instrument),
  }, 4000, 'Choose pictures');
}

function reveal(p) {
  const s = p.scene;
  if (s.type !== 'mashup' || s.phase !== 'choose' || s.paused) return;
  const gains = {};
  const grading = {};
  for (const id of present(p, s.roster)) {
    const pick = s.picks.get(id);
    const animal = pick?.animal === s.pair.animal;
    const instrument = pick?.instrument === s.pair.instrument;
    const points = (Number(animal) + Number(instrument)) * SCORE_PER_SOUND;
    gains[id] = points;
    grading[id] = { animal, instrument };
    if (points) p.picturePoints(id, points);
  }
  p.pictureGo({ ...s, phase: 'roundEnd', gains, grading }, REVEAL_MS, s.round < s.rounds ? 'Next mashup' : 'See the scores');
}

export const mashupGame = {
  start(p, mode = 'family') {
    const deck = shuffle(MASHUP_ANIMALS.flatMap(animal => MASHUP_INSTRUMENTS.map(instrument => ({ animal: animal.id, instrument: instrument.id }))));
    startRound(p, { deck, mode: mode === 'kids' ? 'kids' : 'family', rounds: mode === 'kids' ? 4 : 5 }, 1);
  },

  next(p) {
    const s = p.scene;
    if (s.type !== 'mashup' || s.paused) return;
    if (s.phase === 'listen') {
      p.pictureGo({ ...s, phase: 'choose' }, s.mode === 'kids' ? 38_000 : 26_000, 'Reveal the band');
    } else if (s.phase === 'choose') reveal(p);
    else if (s.phase === 'roundEnd') startRound(p, s, s.round + 1);
  },

  act(p, id, msg) {
    const s = p.scene;
    if (s.type !== 'mashup' || s.phase !== 'choose' || s.paused || !s.roster.includes(id) || !p.players.get(id)?.connected) return;
    if (msg.category !== 'animal' && msg.category !== 'instrument') return;
    const choices = msg.category === 'animal' ? s.animals : s.instruments;
    if (typeof msg.choice !== 'string' || !choices.includes(msg.choice)) return;
    const before = s.picks.get(id);
    if (complete(before) || before?.[msg.category] === msg.choice) return;
    s.picks.set(id, { ...before, [msg.category]: msg.choice });
    p.changed();
    mashupGame.waiting(p);
  },

  waiting(p) {
    const s = p.scene;
    if (s.type !== 'mashup' || s.phase !== 'choose' || s.paused) return;
    const here = connected(p, s.roster);
    if (here.length && here.every(id => complete(s.picks.get(id)))) reveal(p);
  },

  view(p, viewer) {
    const s = p.scene;
    const ids = present(p, s.roster);
    const mine = s.picks.get(viewer);
    const output = {
      animals: [...s.animals], instruments: [...s.instruments],
      // Clients need these two sound IDs to synthesize the audible clue.
      // The visible performer and grading only appear after the reveal.
      cues: [s.pair.animal, s.pair.instrument],
      answered: ids.filter(id => complete(s.picks.get(id))).length,
      total: ids.length,
      pick: mine ? { ...mine } : null,
      locked: complete(mine),
    };
    if (s.phase === 'roundEnd') {
      output.answer = { ...s.pair };
      output.gains = { ...s.gains };
      output.mine = s.grading[viewer] ? { ...s.grading[viewer] } : null;
      output.award = s.gains[viewer] ?? 0;
    }
    return output;
  },
};
