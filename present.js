import { pace, shuffle } from './util.js';

const CHOOSE_MS = 10_000;
const COUNTDOWN_MS = pace(3000);
const REVEAL_MS = pace(3800);
const REACTIONS = ['laugh', 'shock', 'go', 'stop', 'hide'];
const TIMED = ['choose', 'countdown', 'reveal'];

export const present = {
  startPresent() {
    this.presentRound(1, { records: new Map() });
  },

  presentRound(round, game = this.scene) {
    const participants = this.online().map((p) => p.id);
    if (round > 3 || participants.length < 2) return this.presentResults(game);
    for (const id of participants) if (!game.records.has(id)) game.records.set(id, { points: 0, risks: 0, coal: 0, best: 0, saved: 0 });
    this.go({
      type: 'present', phase: 'choose', round, rounds: 3, amount: 100,
      records: game.records, participants, deck: shuffle(['candy', 'bear', 'star', 'diamond', 'coal']),
      opened: [], rows: new Map(participants.map((id) => [id, { status: 'active', bank: 0 }])),
      picks: new Map(), keepers: [], riskers: [], paused: false, reactions: [], reactionAt: new Map(),
    }, CHOOSE_MS, () => this.presentCountdown());
  },

  presentPick(id, msg) {
    const s = this.scene;
    if (s.type !== 'present' || s.phase !== 'choose' || msg.sceneId !== this.sceneId) return;
    if (!this.players.get(id)?.connected || s.rows.get(id)?.status !== 'active' || s.picks.has(id)) return;
    if (!['keep', 'risk'].includes(msg.choice)) return;
    if (!s.paused && Date.now() >= s.endsAt) return this.presentCountdown();
    s.picks.set(id, msg.choice);
    this.presentWaiting();
    this.changed();
  },

  presentWaiting() {
    const s = this.scene;
    if (s.type !== 'present' || s.phase !== 'choose' || s.paused) return;
    const here = [...s.rows].filter(([id, row]) => row.status === 'active' && this.players.get(id)?.connected);
    if (here.every(([id]) => s.picks.has(id))) this.presentCountdown();
  },

  presentBank(id, voluntary) {
    const s = this.scene;
    const row = s.rows.get(id), record = s.records.get(id);
    if (!this.players.has(id) || row?.status !== 'active') return;
    row.status = 'safe';
    row.bank = s.amount;
    record.points += s.amount;
    record.best = Math.max(record.best, s.amount);
    if (voluntary) record.saved += s.amount;
    this.award(id, s.amount);
  },

  presentCountdown() {
    const s = this.scene;
    if (s.type !== 'present' || s.phase !== 'choose' || s.paused) return;
    const keepers = [], riskers = [];
    for (const [id, row] of s.rows) {
      if (!this.players.has(id) || row.status !== 'active') continue;
      const choice = s.picks.get(id) ?? 'keep';
      s.picks.set(id, choice);
      if (choice === 'risk') {
        riskers.push(id);
        s.records.get(id).risks++;
        this.players.get(id).stats.presentRisks++;
      } else {
        keepers.push(id);
        this.presentBank(id, true);
      }
    }
    this.go({ ...s, keepers, riskers, phase: riskers.length ? 'countdown' : 'roundEnd', remainingMs: undefined }, riskers.length ? COUNTDOWN_MS : 0, () => this.presentReveal());
  },

  presentReveal() {
    const s = this.scene;
    if (s.type !== 'present' || s.phase !== 'countdown' || s.paused) return;
    const gift = s.deck.shift();
    s.opened.push(gift);
    s.amount = gift === 'coal' ? 0 : Math.min(800, gift === 'diamond' ? s.amount * 2 : s.amount + ({ candy: 50, bear: 100, star: 150 }[gift] ?? 0));
    const lastGood = s.opened.filter((g) => g !== 'coal').length === 4;
    for (const [id, row] of s.rows) {
      if (!this.players.has(id) || row.status !== 'active') continue;
      if (gift === 'coal') { row.status = 'coal'; s.records.get(id).coal++; }
      else if (lastGood) this.presentBank(id, false);
    }
    this.go({ ...s, phase: 'reveal', gift, paused: false, remainingMs: undefined }, REVEAL_MS, () => this.presentAfterReveal());
  },

  presentAfterReveal() {
    const s = this.scene;
    if (s.type !== 'present' || s.phase !== 'reveal' || s.paused) return;
    if (![...s.rows].some(([id, row]) => this.players.has(id) && row.status === 'active')) return this.go({ ...s, phase: 'roundEnd', remainingMs: undefined });
    this.go({ ...s, phase: 'choose', picks: new Map(), keepers: [], riskers: [], gift: undefined, paused: false, remainingMs: undefined }, CHOOSE_MS, () => this.presentCountdown());
    this.presentWaiting();
  },

  presentPause() {
    const s = this.scene;
    if (s.type !== 'present' || !TIMED.includes(s.phase) || s.paused) return;
    if (Date.now() >= s.endsAt) return this.presentTimedNext();
    this.go({ ...s, paused: true, remainingMs: s.endsAt - Date.now() });
  },

  presentResume() {
    const s = this.scene;
    if (s.type !== 'present' || !TIMED.includes(s.phase) || !s.paused) return;
    this.go({ ...s, paused: false, remainingMs: undefined }, Math.max(1, s.remainingMs), () => this.presentTimedNext());
    this.presentWaiting();
  },

  presentTimedNext() {
    const s = this.scene;
    if (s.type !== 'present' || s.paused) return;
    if (s.phase === 'choose') this.presentCountdown();
    else if (s.phase === 'countdown') this.presentReveal();
    else if (s.phase === 'reveal') this.presentAfterReveal();
  },

  presentReact(id, msg) {
    const s = this.scene;
    if (s.type !== 'present' || s.phase === 'results' || msg.sceneId !== this.sceneId) return;
    if (!this.players.get(id)?.connected || s.rows.get(id)?.status !== 'safe' || !REACTIONS.includes(msg.kind)) return;
    const at = Date.now();
    if (s.reactionAt.has(id) && at - s.reactionAt.get(id) < 1200) return;
    s.reactionAt.set(id, at);
    s.reactions = [...s.reactions.filter((r) => at - r.at < 4500), { id, kind: msg.kind, at }].slice(-24);
    this.changed();
  },

  presentResults(game = this.scene) {
    const ranking = [...game.records].filter(([id]) => this.players.has(id)).map(([id, r]) => ({ id, ...r })).sort((a, b) => b.points - a.points);
    const awards = [
      ['Christmas Millionaire', 'points'], ['Fearless Lion', 'risks'], ['Smart Saver', 'saved'], ['Coal Collector', 'coal'], ['Lucky Elf', 'best'],
    ].map(([title, key]) => {
      const value = Math.max(0, ...ranking.map((r) => r[key]));
      return { title, value, ids: value ? ranking.filter((r) => r[key] === value).map((r) => r.id) : [] };
    });
    this.go({ type: 'present', phase: 'results', ranking, awards });
  },

  presentView(viewer, base) {
    const s = this.scene;
    if (s.phase === 'results') return { ...base, ranking: s.ranking, awards: s.awards };
    const rows = [...s.rows].filter(([id]) => this.players.has(id)).map(([id, row]) => ({ id, ...row, points: s.records.get(id).points }));
    return {
      ...base, paused: s.paused, remainingMs: s.remainingMs, amount: s.amount,
      remaining: s.deck.length, opened: [...s.opened], gift: s.phase === 'reveal' ? s.gift : undefined,
      rows, playing: s.rows.has(viewer) && this.players.has(viewer), pick: s.picks.get(viewer) ?? null,
      decided: rows.filter((r) => s.picks.has(r.id) && (s.phase !== 'choose' || r.status === 'active')).length,
      keepers: s.phase === 'choose' ? [] : s.keepers.filter((id) => this.players.has(id)),
      riskers: s.phase === 'choose' ? [] : s.riskers.filter((id) => this.players.has(id)),
      reactions: s.reactions.filter((r) => this.players.has(r.id) && Date.now() - r.at < 4500),
      canReact: s.rows.get(viewer)?.status === 'safe' && !!this.players.get(viewer)?.connected,
    };
  },
};
