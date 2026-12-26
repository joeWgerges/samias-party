import { FACTORY_PARTS, factoryChoices } from './public/picture-factory-data.js';

const nextPart = picks => FACTORY_PARTS.find(part => !picks?.[part]) ?? null;
const current = (p, s) => s.roster.filter(id => p.players.get(id)?.connected);
const plans = (roster, choices) => roster.map((id, index) => {
  const designers = {
    head: id,
    outfit: roster[(index - 1 + roster.length) % roster.length],
    feet: roster[(index - 2 + roster.length) % roster.length],
  };
  const parts = Object.fromEntries(FACTORY_PARTS.map(part => [part, choices.get(designers[part])?.[part] ?? null]));
  return { id, ...parts, complete: FACTORY_PARTS.every(part => parts[part]), designers };
});
function startRound(p, mode, round, rounds) {
  const roster = p.online().map(player => player.id);
  if (roster.length < 3) return p.pictureFinish();
  p.pictureGo({
    type: 'factory', phase: 'design', mode, round, rounds, roster,
    choices: new Map(), votes: new Map(), characters: [], winners: [], gains: {},
  }, mode === 'kids' ? 60_000 : 40_000, 'Reveal the characters');
}
function showCharacters(p) {
  const s = p.scene;
  const characters = plans(s.roster, s.choices);
  if (!characters.some(character => character.complete)) return finishRound(p, { ...s, characters });
  const paradeMs = s.roster.length > 24 ? Math.ceil(characters.length / 6) * 4_000 : 10_000;
  p.pictureGo({ ...s, phase: 'parade', characters }, paradeMs, 'Vote now');
}
function finishRound(p, s = p.scene) {
  if (s.phase === 'roundEnd' || s.phase === 'results') return;
  const counts = new Map();
  for (const [voter, target] of s.votes) {
    if (!p.players.has(voter) || !s.characters.some(character => character.id === target && character.complete)) continue;
    counts.set(target, (counts.get(target) ?? 0) + 1);
  }
  const high = Math.max(0, ...counts.values());
  const winners = high > 0 ? s.characters.filter(character => counts.get(character.id) === high).map(character => character.id) : [];
  const makers = new Set(s.characters.filter(character => winners.includes(character.id)).flatMap(character => Object.values(character.designers)));
  const gains = {};
  for (const id of makers) {
    if (!p.players.has(id)) continue;
    gains[id] = 100;
    p.picturePoints(id, 100);
  }
  const resultMs = s.roster.length > 24 ? Math.max(7_000, Math.ceil(Math.max(1, winners.length) / 6) * 3_000) : 7_000;
  p.pictureGo({ ...s, phase: 'roundEnd', winners, gains, counts: Object.fromEntries(counts), votes: new Map() }, resultMs, s.round < s.rounds ? 'Next creations' : 'See the winners');
}
export const factoryGame = {
  start(p, mode = 'family') {
    startRound(p, mode === 'kids' ? 'kids' : 'family', 1, mode === 'kids' ? 2 : 3);
  },
  next(p) {
    const s = p.scene;
    if (s.type !== 'factory' || s.paused) return;
    if (s.phase === 'design') return showCharacters(p);
    if (s.phase === 'parade') {
      const baseMs = s.mode === 'kids' ? 35_000 : 25_000;
      const voteMs = s.roster.length > 24 ? Math.max(baseMs, Math.ceil(s.characters.length / 6) * 6_000) : baseMs;
      return p.pictureGo({ ...s, phase: 'vote' }, voteMs, 'Close the vote');
    }
    if (s.phase === 'vote') return finishRound(p);
    if (s.phase === 'roundEnd') return s.round >= s.rounds ? p.pictureFinish() : startRound(p, s.mode, s.round + 1, s.rounds);
  },
  act(p, id, msg) {
    const s = p.scene;
    if (s.type !== 'factory' || s.paused || !s.roster.includes(id) || !p.players.get(id)?.connected) return;
    if (s.phase === 'design') {
      const mine = s.choices.get(id) ?? {};
      if (!nextPart(mine) || msg.part !== nextPart(mine) || !factoryChoices(msg.part, s.mode).some(choice => choice.id === msg.choice)) return;
      s.choices.set(id, { ...mine, [msg.part]: msg.choice });
      p.changed();
      return p.checkWaiting();
    }
    if (s.phase === 'vote') {
      if (s.votes.has(id) || typeof msg.choice !== 'string' || !s.characters.some(character => character.id === msg.choice && character.complete)) return;
      s.votes.set(id, msg.choice);
      p.changed();
      p.checkWaiting();
    }
  },
  waiting(p) {
    const s = p.scene;
    if (s.type !== 'factory' || s.paused) return;
    const here = current(p, s);
    if (!here.length) return;
    if (s.phase === 'design' && here.every(id => nextPart(s.choices.get(id)) === null)) showCharacters(p);
    else if (s.phase === 'vote' && here.every(id => s.votes.has(id))) finishRound(p);
  },
  view(p, viewer) {
    const s = p.scene;
    const mine = s.choices.get(viewer);
    const progress = s.roster.filter(id => p.players.has(id)).map(id => ({
      id, count: FACTORY_PARTS.filter(part => s.choices.get(id)?.[part]).length,
    }));
    if (s.phase === 'design') return {
      progress,
      part: s.roster.includes(viewer) ? nextPart(mine) : null,
      chosen: viewer === 'host' ? null : { ...(mine ?? {}) },
      complete: s.roster.includes(viewer) && nextPart(mine) === null,
    };
    const characters = s.characters.map(({ designers, ...character }) => s.phase === 'roundEnd' ? { ...character, designers } : character);
    return {
      progress, characters,
      voted: viewer !== 'host' && s.votes.has(viewer),
      myVote: viewer === 'host' ? null : s.votes.get(viewer) ?? null,
      voteCount: s.votes.size,
      ...(s.phase === 'roundEnd' ? { winners: s.winners, gains: s.gains, counts: s.counts ?? {} } : {}),
    };
  },
};
