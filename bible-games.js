import { TRIVIA } from './content.js';
import { FAMILY_TRIVIA } from './bible-family.js';
import { FUN_TRIVIA } from './bible-fun.js';
import { KIDS_TRIVIA } from './bible-kids.js';
import { BIBLE_CLUES } from './bible-clues.js';
import { shuffle } from './util.js';

export const TRIVIA_BANKS = { christmas: TRIVIA, family: FAMILY_TRIVIA, fun: FUN_TRIVIA, kids: KIDS_TRIVIA };
const PEOPLE = BIBLE_CLUES.filter((c) => c.kind === 'person');
const PLACES = BIBLE_CLUES.filter((c) => c.kind === 'place');
const HINT_MS = 8_000;

// Finish the old deck before starting a new one. If a game crosses the
// boundary, put the cards just dealt at the back of the new deck.
export function deal(decks, bank, count) {
  const deck = decks.get(bank) ?? [];
  const cards = deck.splice(0, count);
  if (cards.length < count) {
    deck.push(...shuffle(bank.filter((c) => !cards.includes(c))), ...shuffle(cards));
    cards.push(...deck.splice(0, count - cards.length));
  }
  decks.set(bank, deck);
  return cards;
}

export const clues = {
  startClues(mode = 'mixed') {
    const take = (bank, count) => deal(this.bibleDecks, bank, count);
    const cards = mode === 'mixed'
      ? shuffle([...take(PEOPLE, 3), ...take(PLACES, 3)])
      : take(mode === 'people' ? PEOPLE : PLACES, 6);
    this.clueRound(1, { mode, cards, records: new Map() });
  },

  clueRound(round, game = this.scene) {
    const ids = this.online().map((p) => p.id);
    const { mode, cards, records } = game;
    if (round > cards.length || ids.length < 2) {
      const ranking = [...records].filter(([id]) => this.players.has(id))
        .map(([id, stats]) => ({ id, ...stats }))
        .sort((a, b) => b.points - a.points || b.firsts - a.firsts);
      return this.go({ type: 'clues', phase: 'results', mode, ranking });
    }
    for (const id of ids) if (!records.has(id)) records.set(id, { right: 0, firsts: 0, points: 0 });
    const card = cards[round - 1];
    this.go({
      type: 'clues', phase: 'play', mode, round, rounds: cards.length, cards, records,
      ids, card, options: shuffle(card.options), picks: new Map(), hint: 1, paused: false,
    }, HINT_MS, () => this.clueAdvance());
  },

  clueControls() {
    const s = this.scene;
    const end = { do: 'end', label: 'End game', quiet: true };
    if (s.phase === 'results') return [{ do: 'again', label: 'Play again' }, { do: 'end', label: 'Pick another game', quiet: true }];
    if (s.phase === 'reveal') return [{ do: 'next', label: s.round < s.rounds ? 'Next mystery' : 'See results' }, end];
    if (s.paused) return [{ do: 'resume', label: 'Resume timer' }, end];
    return [{ do: 'pause', label: 'Pause timer' }, { do: 'next', label: s.hint < 3 ? 'Next hint' : 'Reveal answer', quiet: true }, end];
  },

  clueControl({ do: action }) {
    const s = this.scene;
    if (s.phase === 'reveal') return this.clueRound(s.round + 1);
    if (action === 'pause') {
      const remainingMs = s.endsAt - Date.now();
      if (remainingMs <= 0) return this.clueAdvance();
      this.go({ ...s, remainingMs, paused: true });
    } else if (action === 'resume') {
      this.go({ ...s, paused: false, remainingMs: undefined }, s.remainingMs, () => this.clueAdvance());
      this.clueWaiting();
    } else this.clueAdvance();
  },

  clueAdvance() {
    const s = this.scene;
    if (s.type !== 'clues' || s.phase !== 'play' || s.paused) return;
    if (s.hint >= 3) return this.clueReveal();
    this.go({ ...s, hint: s.hint + 1 }, HINT_MS, () => this.clueAdvance());
  },

  cluePick(id, msg) {
    const s = this.scene;
    if (s.type !== 'clues' || s.phase !== 'play' || s.paused || msg.sceneId !== this.sceneId) return;
    if (!this.players.get(id)?.connected || !s.ids.includes(id) || s.picks.has(id)) return;
    if (!Number.isInteger(msg.option) || !s.options[msg.option]) return;
    if (Date.now() >= s.endsAt) return this.clueAdvance();
    // Map order is arrival order at the server; never use the phone's clock.
    s.picks.set(id, { option: msg.option, hint: s.hint });
    this.clueWaiting();
    this.changed();
  },

  clueWaiting() {
    const s = this.scene;
    if (s.type !== 'clues' || s.phase !== 'play' || s.paused) return;
    const here = s.ids.filter((id) => this.players.get(id)?.connected);
    if (here.length && here.every((id) => s.picks.has(id))) this.clueReveal();
  },

  clueReveal() {
    const s = this.scene;
    if (s.type !== 'clues' || s.phase !== 'play') return;
    const eligible = s.ids.filter((id) => this.players.has(id));
    const ranking = [];
    for (const [id, pick] of s.picks) {
      if (!this.players.has(id) || s.options[pick.option] !== s.card.answer) continue;
      const place = ranking.length + 1;
      const points = ([300, 200, 150][place - 1] ?? 100) + (3 - pick.hint) * 25;
      const record = s.records.get(id);
      record.right++;
      record.points += this.award(id, points);
      if (place === 1) {
        record.firsts++;
        this.players.get(id).stats.clueFirsts++;
      }
      ranking.push({ id, place, hint: pick.hint, points });
    }
    for (const id of eligible) if (!ranking.some((r) => r.id === id)) ranking.push({ id, points: 0 });
    this.go({ ...s, phase: 'reveal', ranking });
  },

  clueView(viewer, base) {
    const s = this.scene;
    if (s.phase === 'results') return { ...base, mode: s.mode, ranking: s.ranking };
    const over = s.phase === 'reveal';
    const ids = s.ids.filter((id) => this.players.has(id));
    return {
      ...base, mode: s.mode, paused: s.paused, remainingMs: s.remainingMs,
      kind: s.card.kind, hints: s.card.hints.slice(0, over ? 3 : s.hint), options: s.options,
      playing: ids.includes(viewer), pick: s.picks.get(viewer)?.option ?? null,
      answered: ids.filter((id) => s.picks.has(id)).length, total: ids.length,
      ...(over && { answer: s.card.answer, refs: s.card.refs, ranking: s.ranking }),
    };
  },
};
