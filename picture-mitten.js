import { shuffle } from './util.js';
import { MITTEN_PATCHES } from './public/picture-mitten-data.js';

const tones = ['#9b3044', '#256b61', '#355b83', '#745187', '#a46333'];
const config = mode => mode === 'kids'
  ? { rounds: 5, chooseMs: 25_000, count: round => round <= 2 ? 2 : round <= 4 ? 3 : 4 }
  : { rounds: 6, chooseMs: 20_000, count: round => round <= 2 ? 3 : round <= 4 ? 4 : 5 };

function round(p, number, mode, previous = []) {
  const settings = config(mode);
  const roster = p.online().map(player => player.id);
  if (number > settings.rounds || roster.length < 2) return p.pictureFinish();
  const selected = shuffle(MITTEN_PATCHES).slice(0, settings.count(number));
  // Avoid repeating the last answer where the new set permits another answer.
  const candidates = selected.filter(patch => patch.id !== previous.at(-1));
  const odd = shuffle(candidates.length ? candidates : selected)[0].id;
  const ids = shuffle([...selected.map(patch => patch.id), ...selected.filter(patch => patch.id !== odd).map(patch => patch.id)]);
  const mittens = ids.map((patch, index) => ({
    patch,
    tone: tones[Math.floor(Math.random() * tones.length)],
    flip: Math.random() < .5,
    tilt: Math.round(Math.random() * 18 - 9),
    key: `${number}-${index}`,
  }));
  p.pictureGo({
    type: 'mitten', phase: 'choose', mode, round: number, rounds: settings.rounds,
    roster, mittens, choices: shuffle(selected).map(patch => patch.id), odd,
    answers: new Map(), outcomes: [], past: [...previous, odd],
  }, settings.chooseMs, 'Show the lonely mitten');
}

function reveal(p) {
  const s = p.scene;
  if (s.type !== 'mitten' || s.phase !== 'choose') return;
  const outcomes = s.roster.filter(id => p.players.has(id)).map(id => {
    const choice = s.answers.get(id) ?? null;
    const correct = choice !== null && choice === s.odd;
    const points = correct ? 100 : 0;
    if (points) p.picturePoints(id, points);
    return { id, choice, correct, points };
  });
  p.pictureGo({ ...s, phase: 'roundEnd', outcomes }, 6_000, s.round < s.rounds ? 'Next mittens' : 'See the scores');
}

export const mittenGame = {
  start(p, mode = 'family') { round(p, 1, mode === 'kids' ? 'kids' : 'family'); },
  next(p) {
    const s = p.scene;
    if (s.type !== 'mitten') return;
    if (s.phase === 'choose') return reveal(p);
    if (s.phase === 'roundEnd') return round(p, s.round + 1, s.mode, s.past);
  },
  act(p, id, msg) {
    const s = p.scene;
    if (s.type !== 'mitten' || s.phase !== 'choose' || !s.roster.includes(id)
      || !p.players.get(id)?.connected || s.answers.has(id) || !s.choices.includes(msg.choice)) return;
    s.answers.set(id, msg.choice);
    p.changed();
    p.checkWaiting();
  },
  waiting(p) {
    const s = p.scene;
    if (s.type !== 'mitten' || s.phase !== 'choose' || s.paused) return;
    const here = s.roster.filter(id => p.players.get(id)?.connected);
    if (here.length && here.every(id => s.answers.has(id))) reveal(p);
  },
  view(p, viewer) {
    const s = p.scene;
    const revealed = s.phase === 'roundEnd';
    const picked = s.answers.get(viewer) ?? null;
    return {
      mittens: s.mittens.map(mitten => ({ ...mitten })),
      choices: [...s.choices],
      answered: s.roster.filter(id => s.answers.has(id)).length,
      picked,
      submitted: picked !== null,
      ...(revealed ? { odd: s.odd, outcomes: s.outcomes.map(outcome => ({ ...outcome })) } : {}),
    };
  },
};
