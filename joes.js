import { WHO_KNOWS_THE_JOES } from './who-knows-the-joes.js';
import { pace, shuffle } from './util.js';

const ANSWER_MS = 20_000;
const REVEAL_MS = pace(3000);

export const joes = {
  startJoes() {
    const roster = this.online().map((p) => p.id);
    const first = shuffle(roster), second = shuffle(roster);
    // Two complete passes give everyone one turn before anyone gets a second.
    if (second[0] === first.at(-1)) second.push(second.shift());
    const order = [...first, ...second];
    const records = new Map(roster.map((id) => [id, { right: 0, points: 0 }]));
    this.joesRound(1, { roster, order, records, usedQuestions: new Set(), questionsByPlayer: new Map(roster.map(id => [id, new Set()])), rounds: order.length });
  },

  joesRound(round, game = this.scene) {
    const here = game.roster.filter((id) => this.players.get(id)?.connected);
    if (here.length < 2) return this.joesResults(game);
    while (round <= game.rounds && !here.includes(game.order[round - 1])) round++;
    if (round > game.rounds) return this.joesResults(game);
    const featured = game.order[round - 1];
    const seen = game.questionsByPlayer.get(featured);
    // Large parties need up to 100 turns from the existing 80-question bank.
    // Exhaust a full cycle before reusing a prompt, never for the same person.
    if (game.usedQuestions.size === WHO_KNOWS_THE_JOES.length) game.usedQuestions.clear();
    const eligible = item => !game.usedQuestions.has(item.id) && !seen.has(item.id);
    let index = this.joesDeck.findIndex(eligible);
    if (index < 0) {
      this.joesDeck = shuffle(WHO_KNOWS_THE_JOES);
      index = this.joesDeck.findIndex(eligible);
    }
    const [item] = this.joesDeck.splice(index, 1);
    game.usedQuestions.add(item.id);
    seen.add(item.id);
    const featuredName = this.players.get(featured).name;
    this.go({
      type: 'joes', phase: 'play', round, rounds: game.rounds,
      roster: game.roster, order: game.order, records: game.records, usedQuestions: game.usedQuestions, questionsByPlayer: game.questionsByPlayer,
      featured, featuredName, questionId: item.id, category: item.category,
      question: item.q.replace('{name}', () => featuredName), choices: [...item.choices],
      participants: here, picks: new Map(), paused: false,
    }, ANSWER_MS, () => this.joesCountdown());
  },

  joesPick(id, msg) {
    const s = this.scene;
    if (s.type !== 'joes' || s.phase !== 'play' || msg.sceneId !== this.sceneId) return;
    if (!s.participants.includes(id) || !this.players.get(id)?.connected || s.picks.has(id)) return;
    if (!Number.isInteger(msg.option) || msg.option < 0 || msg.option >= s.choices.length) return;
    if (!s.paused && Date.now() >= s.endsAt) return this.joesCountdown();
    s.picks.set(id, msg.option);
    this.joesWaiting();
    this.changed();
  },

  joesWaiting() {
    const s = this.scene;
    if (s.type !== 'joes' || s.phase !== 'play' || s.paused) return;
    if (this.players.has(s.featured) && !s.picks.has(s.featured)) return;
    const here = s.participants.filter((id) => this.players.get(id)?.connected);
    if (here.length && here.every((id) => s.picks.has(id))) this.joesCountdown();
  },

  joesCountdown() {
    const s = this.scene;
    if (s.type !== 'joes' || s.phase !== 'play' || s.paused) return;
    this.go({ ...s, phase: 'countdown', remainingMs: undefined }, REVEAL_MS, () => this.joesReveal());
  },

  joesPause() {
    const s = this.scene;
    if (s.type !== 'joes' || !['play', 'countdown'].includes(s.phase) || s.paused) return;
    if (Date.now() >= s.endsAt) return s.phase === 'play' ? this.joesCountdown() : this.joesReveal();
    const remainingMs = Math.max(0, s.endsAt - Date.now());
    this.go({ ...s, paused: true, remainingMs });
  },

  joesResume() {
    const s = this.scene;
    if (s.type !== 'joes' || !s.paused || !['play', 'countdown'].includes(s.phase)) return;
    this.go({ ...s, paused: false, remainingMs: undefined }, Math.max(1, s.remainingMs), () => {
      if (s.phase === 'play') this.joesCountdown();
      else this.joesReveal();
    });
    this.joesWaiting();
  },

  joesReveal(skipped = false) {
    const s = this.scene;
    if (s.type !== 'joes' || !['play', 'countdown'].includes(s.phase)) return;
    const participants = s.participants.filter((id) => this.players.has(id));
    const answer = !skipped && this.players.has(s.featured) ? s.picks.get(s.featured) ?? null : null;
    const gains = {};
    if (answer !== null) {
      const guessers = participants.filter((id) => id !== s.featured);
      for (const id of guessers) {
        if (s.picks.get(id) !== answer) continue;
        gains[id] = this.award(id, 100);
        s.records.get(id).right++;
        s.records.get(id).points += 100;
        this.players.get(id).stats.joes++;
      }
      if (guessers.length && guessers.every((id) => s.picks.get(id) === answer)) {
        gains[s.featured] = this.award(s.featured, 50);
        s.records.get(s.featured).points += 50;
      }
    }
    this.go({ ...s, phase: 'reveal', paused: false, remainingMs: undefined, answer, gains, skipped });
  },

  joesResults(game = this.scene) {
    const ranking = [...game.records].filter(([id]) => this.players.has(id))
      .map(([id, record]) => ({ id, ...record }))
      .sort((a, b) => b.right - a.right || b.points - a.points);
    const top = ranking[0]?.right ?? 0;
    const winners = top ? ranking.filter((r) => r.right === top).map((r) => r.id) : [];
    this.go({ type: 'joes', phase: 'results', ranking, winners });
  },

  joesView(viewer, base) {
    const s = this.scene;
    if (s.phase === 'results') return { ...base, ranking: s.ranking, winners: s.winners };
    const ids = s.participants.filter((id) => this.players.has(id));
    const view = {
      ...base, featured: s.featured, featuredName: s.featuredName,
      questionId: s.questionId, question: s.question, category: s.category, choices: s.choices,
      playing: ids.includes(viewer), pick: s.phase === 'reveal' && s.skipped ? null : s.picks.get(viewer) ?? null,
      answered: ids.filter((id) => s.picks.has(id)).length, total: ids.length,
      paused: s.paused, remainingMs: s.remainingMs,
    };
    if (s.phase === 'reveal') Object.assign(view, {
      answer: s.answer, picks: s.skipped ? {} : Object.fromEntries([...s.picks].filter(([id]) => this.players.has(id))),
      gains: s.gains, skipped: s.skipped,
    });
    return view;
  },
};
