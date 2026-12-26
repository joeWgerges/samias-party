import { shuffle } from './util.js';
import { HIDE_SPOTS } from './public/picture-hide-data.js';

const validSpot = (choice) => Number.isInteger(choice) && choice >= 0 && choice < HIDE_SPOTS.length;
const connected = (p, id) => p.players.get(id)?.connected === true;
const hidingIds = (s) => s.roster.filter((id) => id !== s.seekerId);

function round(p, previous) {
  const roster = p.online().map(({ id }) => id);
  if (roster.length < 3 || previous.round >= previous.rounds) return p.pictureFinish();
  const order = previous.order.filter((id) => roster.includes(id));
  order.push(...shuffle(roster.filter((id) => !order.includes(id))));
  let served = previous.served.filter((id) => roster.includes(id));
  if (order.every((id) => served.includes(id))) served = [];
  const seekerId = order.find((id) => !served.includes(id));
  p.pictureGo({
    type: 'hide', mode: previous.mode, phase: 'hide',
    round: previous.round + 1, rounds: previous.rounds, roster,
    order, served: [...served, seekerId], seekerId,
    hides: new Map(), sniff: null, gains: null, skipped: false,
  }, previous.mode === 'kids' ? 25_000 : 20_000, 'Let Kimo sniff');
}

function reveal(p, skipped = false) {
  const s = p.scene;
  if (s.type !== 'hide' || !['hide', 'seek'].includes(s.phase)) return;
  const hides = [...s.hides].filter(([id]) => p.players.has(id) && s.roster.includes(id));
  const sniffed = !skipped && validSpot(s.sniff) && hides.length > 0 && connected(p, s.seekerId);
  const gains = Object.fromEntries(s.roster.map((id) => [id, 0]));
  if (sniffed) {
    const found = hides.filter(([, choice]) => choice === s.sniff).length;
    // Each caught elf earns 50, with a three-elf cap in larger rooms.
    gains[s.seekerId] = Math.min(150, found * 50);
    for (const [id, choice] of hides) if (choice !== s.sniff) gains[id] = 100;
    for (const [id, points] of Object.entries(gains)) if (points > 0) p.picturePoints(id, points);
  }
  const resultMs = s.roster.length > 24 && sniffed ? Math.max(6_000, Math.ceil(hides.length / 12) * 3_000) : 6_000;
  p.pictureGo({ ...s, phase: 'roundEnd', gains, skipped: !sniffed }, resultMs, s.round === s.rounds ? 'See scores' : 'Next hiding game');
}

function seek(p) {
  const s = p.scene;
  if (s.type !== 'hide' || s.phase !== 'hide') return;
  if (!connected(p, s.seekerId) || s.hides.size === 0) return reveal(p, true);
  p.pictureGo({ ...s, phase: 'seek' }, s.mode === 'kids' ? 18_000 : 12_000, 'Finish this turn');
}

export const hideGame = {
  start(p, mode = 'family') {
    const roster = p.online().map(({ id }) => id);
    if (roster.length < 3) return p.lobby();
    round(p, {
      mode: mode === 'kids' ? 'kids' : 'family', round: 0,
      rounds: mode === 'kids' ? 4 : Math.max(4, Math.min(6, roster.length)),
      order: shuffle(roster), served: [],
    });
  },
  next(p) {
    const s = p.scene;
    if (s.type !== 'hide' || s.paused) return;
    if (s.phase === 'hide') return seek(p);
    if (s.phase === 'seek') return reveal(p, true);
    if (s.phase === 'roundEnd') return round(p, s);
  },
  act(p, id, msg) {
    const s = p.scene;
    if (s.type !== 'hide' || s.paused || !connected(p, id) || !s.roster.includes(id) || !validSpot(msg.choice)) return;
    if (s.phase === 'hide' && id !== s.seekerId && !s.hides.has(id)) {
      s.hides.set(id, msg.choice);
      p.changed();
      hideGame.waiting(p);
    } else if (s.phase === 'seek' && id === s.seekerId && s.sniff === null) {
      s.sniff = msg.choice;
      reveal(p);
    }
  },
  waiting(p) {
    const s = p.scene;
    if (s.type !== 'hide' || s.paused || !['hide', 'seek'].includes(s.phase)) return;
    if (!connected(p, s.seekerId)) return reveal(p, true);
    if (s.phase === 'hide') {
      const here = hidingIds(s).filter((id) => connected(p, id));
      if (here.length > 0 && here.every((id) => s.hides.has(id))) seek(p);
    }
  },
  view(p, viewer) {
    const s = p.scene;
    const result = s.phase === 'roundEnd';
    const ownHide = s.hides?.get(viewer);
    return {
      seekerId: s.seekerId,
      role: viewer === s.seekerId ? 'seeker' : s.roster.includes(viewer) ? 'hider' : 'watcher',
      spots: HIDE_SPOTS,
      hiddenCount: [...(s.hides?.keys() ?? [])].filter((id) => p.players.has(id)).length,
      hiderCount: hidingIds(s).filter((id) => p.players.has(id) && (connected(p, id) || s.hides.has(id))).length,
      ownHide: Number.isInteger(ownHide) ? ownHide : null,
      ...(result ? {
        sniff: s.sniff, skipped: s.skipped, gains: s.gains,
        hidden: [...s.hides].filter(([id]) => p.players.has(id)).map(([id, spot]) => ({ id, spot, caught: !s.skipped && spot === s.sniff })),
      } : {}),
    };
  },
};
