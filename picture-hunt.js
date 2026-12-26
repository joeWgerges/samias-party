import { shuffle } from './util.js';
import { HUNT_FINDS, HUNT_HOMES } from './public/picture-hunt-data.js';

const availableHomes = s => HUNT_HOMES.slice(0, s.homeCount ?? 2);
const validHome = (s, id) => availableHomes(s).some(home => home.id === id);
const findById = id => HUNT_FINDS.find(f => f.id === id);
const occupied = (p, s) => availableHomes(s).map(h => h.id).filter(home => s.roster.some(id => p.players.has(id) && s.homes[id] === home));
const homeRows = (p, s) => availableHomes(s).map(home => ({
  ...home,
  members: s.roster.filter(id => p.players.has(id) && s.homes[id] === home.id),
  found: !!s.claims[home.id],
  finder: s.claims[home.id]?.finder ?? null,
  method: s.claims[home.id]?.method ?? null,
}));

function setup(p, previous, round) {
  const roster = p.online().map(player => player.id);
  if (roster.length < 2 || round > previous.rounds) return p.pictureFinish();
  const homes = Object.fromEntries(roster.filter(id => validHome(previous, previous.homes?.[id])).map(id => [id, previous.homes[id]]));
  p.pictureGo({ ...previous, type: 'hunt', phase: 'setup', round, roster, homes, claims: {}, outcome: null },
    previous.mode === 'kids' ? (round === 1 ? 35_000 : 15_000) : (round === 1 ? 25_000 : 12_000), 'Start hunting');
}

function settle(p) {
  const s = p.scene;
  if (s.type !== 'hunt' || s.phase !== 'hunt') return;
  const homes = occupied(p, s);
  const both = homes.length >= 2 && homes.every(home => s.claims[home]);
  const awards = s.roster.filter(id => p.players.has(id) && s.claims[s.homes[id]])
    .map(id => ({ id, points: 100 + (both ? 50 : 0), home: s.homes[id] }));
  for (const award of awards) p.picturePoints(award.id, award.points);
  // Keep the original two-home projection compatible; `all` names its expanded meaning.
  p.pictureGo({ ...s, phase: 'roundEnd', outcome: { both, all: both, any: homes.some(home => s.claims[home]), awards } }, 6_000, s.round < s.rounds ? 'Next find' : 'See the winners');
}

export const huntGame = {
  start(p, mode = 'family') {
    const chosenMode = mode === 'kids' ? 'kids' : 'family';
    const rounds = chosenMode === 'kids' ? 4 : 5;
    const deck = shuffle(HUNT_FINDS).slice(0, rounds).map(find => find.id);
    const homeCount = Number.isInteger(p.pictureHomeCount) ? Math.max(2, Math.min(10, p.pictureHomeCount)) : 2;
    setup(p, { mode: chosenMode, rounds, deck, homeCount, homes: {} }, 1);
  },

  next(p) {
    const s = p.scene;
    if (s.type !== 'hunt' || s.paused) return;
    if (s.phase === 'setup') {
      p.pictureGo({ ...s, phase: 'hunt', claims: {}, outcome: null }, s.mode === 'kids' ? 35_000 : 30_000, 'Finish this find');
      return;
    }
    if (s.phase === 'hunt') return settle(p);
    if (s.phase === 'roundEnd') return setup(p, s, s.round + 1);
  },

  act(p, id, msg) {
    const s = p.scene;
    if (s.type !== 'hunt' || s.paused || !s.roster.includes(id) || !p.players.get(id)?.connected) return;
    if (s.phase === 'setup' && msg.action === 'home' && validHome(s, msg.home)) {
      if (s.homes[id] === msg.home) return;
      s.homes[id] = msg.home;
      p.changed();
      return;
    }
    if (s.phase !== 'hunt' || msg.action !== 'found' || !['found', 'mime'].includes(msg.method)) return;
    const home = s.homes[id];
    if (!validHome(s, home) || s.claims[home]) return;
    s.claims[home] = { finder: id, method: msg.method };
    // Homes may complete at different speeds. A household's one
    // check mark represents a find shown to its own teammates or on a call.
    const homes = occupied(p, s);
    if (homes.length && homes.every(key => s.claims[key])) return settle(p);
    p.changed();
  },

  view(p, viewer) {
    const s = p.scene;
    const mine = s.homes[viewer] ?? null;
    return {
      homes: homeRows(p, s),
      home: mine,
      find: s.phase === 'setup' ? null : findById(s.deck[s.round - 1]),
      occupied: occupied(p, s).length,
      selected: s.roster.filter(id => p.players.has(id) && validHome(s, s.homes[id])).length,
      found: !!s.claims[mine],
      outcome: s.phase === 'roundEnd' ? s.outcome : null,
    };
  },
};
