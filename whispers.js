import { randomUUID } from 'node:crypto';
import { shuffle } from './util.js';
import { suggestions } from './whispers-prompts.js';
import { addInk, INKS, PAPER } from './public/ink.js';
import { WHISPERS_MODES, WHISPER_POINTS, WHISPERS_REACTIONS } from './public/whispers-rules.js';

const PLAY = ['author', 'draw', 'guess'];
const largePhone = (scene, viewer) => scene.roster.length > 24 && viewer !== 'host';
const cleanText = (text) => typeof text === 'string' ? text.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 140) : '';
const entryView = ({ id, player, type, text, art, automatic, blank }) => ({ id, player, type, text, art, automatic, blank });
const storyView = (story, count = story.steps.length) => ({ id: story.id, owner: story.owner, steps: story.steps.slice(0, count).map(entryView) });

export const whispers = {
  startWhispers(mode = 'classic') {
    mode = Object.hasOwn(WHISPERS_MODES, mode) ? mode : 'classic';
    const roster = shuffle(this.online().map((p) => p.id));
    if (roster.length < 3) return this.lobby();
    const names = roster.map((id) => this.players.get(id).name);
    const prompts = suggestions(mode, names, roster.length * 3);
    const chains = roster.map((owner) => ({ id: randomUUID(), owner, steps: [] }));
    this.whispersAssets = new Set();
    this.whisperStage(0, { mode, roster, chains, steps: roster.length < 5 ? 3 : 5,
      records: new Map(roster.map((id) => [id, 0])), prompts, date: new Date().toISOString().slice(0, 10) });
  },

  whisperStage(step, game = this.scene) {
    if (step >= game.steps) return this.whisperRevealStart(game);
    const phase = step === 0 ? 'author' : step % 2 ? 'draw' : 'guess';
    const assignments = new Map();
    game.roster.forEach((id, index) => {
      const chain = game.chains[(index - step + game.roster.length) % game.roster.length];
      const prev = chain.steps.at(-1);
      const draft = { entryId: randomUUID(), chainId: chain.id, kind: phase, text: '', strokes: [], done: false,
        suggestions: step === 0 ? game.prompts.slice(index * 3, index * 3 + 3) : undefined,
        prompt: phase === 'draw' ? prev?.text || 'A mystery Christmas surprise' : undefined,
        art: phase === 'guess' ? prev?.art ?? null : undefined, noDrawing: phase === 'guess' && prev?.blank };
      assignments.set(id, draft);
    });
    this.go({ ...game, type: 'whispers', phase, step, assignments, pageStartedAt: Date.now(), paused: false, remainingMs: undefined }, WHISPERS_MODES[game.mode][`${phase}Ms`], () => this.whisperStageEnd());
    this.whispersWaiting();
  },

  whisperGain(id, points) {
    const s = this.scene;
    if (!this.players.has(id)) return;
    s.records.set(id, (s.records.get(id) ?? 0) + points);
    this.award(id, points);
  },

  whisperFinish(id, automatic = false) {
    const s = this.scene, draft = s.assignments.get(id);
    if (!draft || draft.done) return;
    const draw = s.phase === 'draw';
    const blank = draw ? !draft.strokes.some((stroke) => INKS[stroke.c] !== PAPER) : !draft.text;
    if (!automatic && blank) return;
    const text = draft.text || (s.phase === 'author' ? draft.suggestions[0] : 'A Christmas mystery');
    const art = draw ? randomUUID() : undefined;
    if (draw) { this.gallery.set(art, structuredClone(draft.strokes)); this.whispersAssets.add(art); }
    const chain = s.chains.find((c) => c.id === draft.chainId);
    chain.steps.push({ id: draft.entryId, player: id, type: draw ? 'draw' : 'text', text: draw ? undefined : text, art,
      automatic, submitted: !automatic, blank });
    draft.done = true;
    if (!automatic && s.phase !== 'author') this.whisperGain(id, WHISPER_POINTS);
  },

  whisperStageEnd() {
    const s = this.scene;
    if (s.type !== 'whispers' || !PLAY.includes(s.phase) || s.paused) return;
    for (const id of s.roster) this.whisperFinish(id, true);
    this.whisperStage(s.step + 1);
  },

  whispersWaiting() {
    const s = this.scene;
    if (s.type !== 'whispers' || s.paused) return;
    if (PLAY.includes(s.phase)) {
      const here = s.roster.filter((id) => this.players.get(id)?.connected);
      if (here.length && here.every((id) => s.assignments.get(id).done)) this.whisperStageEnd();
    } else if (s.phase === 'vote') {
      const here = s.roster.filter((id) => this.players.get(id)?.connected);
      // A removed entry is no longer a valid pick. Let its voters choose again.
      const options = this.whisperEntries();
      for (const [voter, target] of s.ballots) {
        if (!this.players.has(voter) || (target !== null && !options.some(e => e.id === target))) s.ballots.delete(voter);
      }
      if (options.length < 2 || (here.length && here.every(id => s.ballots.has(id)))) this.whisperVoteResults();
    }
  },

  whispersAct(id, msg) {
    const s = this.scene;
    if (s.type !== 'whispers' || msg.sceneId !== this.sceneId || !this.players.get(id)?.connected) return;
    if (s.phase === 'results' && msg.t === 'whisperMemory') {
      if (typeof msg.storyId !== 'string' || !s.chains.some(story => story.id === msg.storyId)) return;
      if (s.memorySelections.get(id) === msg.storyId) return;
      s.memorySelections.set(id, msg.storyId);
      return this.changed();
    }
    if (!s.roster.includes(id)) return;
    if (s.phase === 'reveal' && msg.t === 'whisperReact') {
      if (!Object.hasOwn(WHISPERS_REACTIONS, msg.kind)) return;
      const at = Date.now(), last = s.reactionAt.get(id);
      if (last !== undefined && at - last < 1000) return;
      s.reactionAt.set(id, at);
      s.reactions = [...s.reactions.filter((r) => at - r.at < 4500), { id, kind: msg.kind, at }].slice(-24);
      return this.changed();
    }
    if (s.phase === 'vote') return this.whisperBallot(id, msg);
    if (!PLAY.includes(s.phase)) return;
    if (!s.paused && Date.now() >= s.endsAt) return this.whisperStageEnd();
    const draft = s.assignments.get(id);
    if (!draft || draft.done) return;
    if (s.phase === 'draw') {
      if (msg.t === 'whisperInk') addInk(draft.strokes, msg.stroke);
      else if (msg.t === 'whisperSync' && Array.isArray(msg.strokes)) {
        const next = [];
        for (const raw of msg.strokes.slice(0, 600)) addInk(next, raw);
        draft.strokes = next;
      } else if (msg.t === 'whisperUndo') draft.strokes.pop();
      else if (msg.t === 'whisperClear') draft.strokes = [];
      else if (msg.t === 'whisperDone') this.whisperFinish(id);
      else return;
    } else if (msg.t === 'whisperText' || msg.t === 'whisperSubmit') {
      if (typeof msg.text === 'string') draft.text = cleanText(msg.text);
      if (msg.t === 'whisperSubmit') this.whisperFinish(id);
    } else return;
    if (['whisperInk', 'whisperSync', 'whisperText', 'whisperUndo', 'whisperClear'].includes(msg.t)) return;
    this.whispersWaiting();
    this.changed();
  },

  whisperRevealStart(game = this.scene) {
    this.go({ ...game, phase: 'reveal', paused: false, remainingMs: undefined, assignments: undefined,
      storyIndex: 0, revealIndex: game.roster.length > 24 ? game.steps - 1 : 0, reactions: [], reactionAt: new Map() });
  },

  whispersControls() {
    const s = this.scene, end = { do: 'end', label: 'End game', quiet: true };
    if (PLAY.includes(s.phase) || s.phase === 'vote') return [
      { do: s.paused ? 'resume' : 'pause', label: s.paused ? 'Resume timer' : 'Pause timer' },
      ...(s.phase === 'vote' ? [{ do: 'finishVote', label: 'Show scores', quiet: true }] : []), end];
    if (s.phase === 'reveal') {
      const complete = s.revealIndex === s.steps - 1, last = s.storyIndex === s.chains.length - 1;
      const replay = complete && s.roster.length > 24 ? [{ do: 'replay', label: 'Reveal step by step', quiet: true }] : [];
      if (complete && last) {
        if (this.whisperEntries().length < 2) return [{ do: 'vote', label: 'Show scores' }, ...replay, end];
        return [{ do: 'vote', label: 'Vote for funniest story' }, { do: 'skipVote', label: 'Skip voting', quiet: true }, ...replay, end];
      }
      return [{ do: 'next', label: complete ? 'Next story' : 'Next reveal' },
        ...(!complete ? [{ do: 'fast', label: 'Show whole story', quiet: true }] : replay), end];
    }
    return [{ do: 'again', label: 'Play again' }, { do: 'end', label: 'Pick another game', quiet: true }];
  },

  whispersControl(msg) {
    const s = this.scene;
    if (s.type !== 'whispers' || !this.whispersControls().some((c) => c.do === msg.do)) return;
    if (msg.do === 'pause') {
      this.go({ ...s, paused: true, remainingMs: Math.max(1, s.endsAt - Date.now()) });
    } else if (msg.do === 'resume') {
      this.go({ ...s, paused: false, remainingMs: undefined }, Math.max(1, s.remainingMs), () => s.phase === 'vote' ? this.whisperVoteResults() : this.whisperStageEnd());
      this.whispersWaiting();
    } else if (msg.do === 'fast') this.go({ ...s, revealIndex: s.steps - 1 });
    else if (msg.do === 'replay') this.go({ ...s, revealIndex: 0 });
    else if (msg.do === 'next') {
      this.go(s.revealIndex < s.steps - 1 ? { ...s, revealIndex: s.revealIndex + 1 }
        : { ...s, storyIndex: s.storyIndex + 1, revealIndex: s.roster.length > 24 ? s.steps - 1 : 0 });
    } else if (msg.do === 'vote') this.whisperVoteStart();
    else if (msg.do === 'skipVote' || msg.do === 'finishVote') this.whisperVoteResults();
  },

  // The number matches the story the family just watched, even if a story
  // written by the app or the voter's own story is omitted from the phone.
  whisperEntries() {
    return this.scene.chains.flatMap(({ id, owner, steps }, index) => {
      if (!steps[0]?.submitted || !this.players.has(owner)) return [];
      const art = steps.find(step => step.type === 'draw' && !step.blank)?.art;
      return [{ id, owner, number: index + 1, art, original: steps[0].text, final: steps.at(-1).text }];
    });
  },

  whisperVoteStart() {
    const s = this.scene;
    if (this.whisperEntries().length < 2) return this.whisperVoteResults();
    const votingMs = Math.min(s.roster.length > 24 ? 120_000 : 60_000, 30_000 + Math.max(0, s.roster.length - 6) * 2_000);
    this.go({ ...s, phase: 'vote', ballots: new Map(), pageStartedAt: Date.now(), paused: false }, votingMs, () => this.whisperVoteResults());
    this.whispersWaiting();
  },

  whisperBallot(id, msg) {
    const s = this.scene;
    if (msg.t !== 'whisperVote' || s.ballots.has(id)) return;
    if (!s.paused && Date.now() >= s.endsAt) return this.whisperVoteResults();
    if (msg.target !== null && !this.whisperEntries().some(e => e.id === msg.target && e.owner !== id)) return;
    // A vote or a skip is final in one tap. Only this voter sees the choice.
    s.ballots.set(id, msg.target);
    this.whispersWaiting();
    this.changed();
  },

  whisperVoteResults() {
    const s = this.scene;
    if (s.type !== 'whispers' || !['reveal', 'vote'].includes(s.phase)) return;
    const entries = this.whisperEntries();
    const counts = new Map(entries.map(e => [e.id, 0]));
    let voteCount = 0;
    for (const [voter, target] of s.ballots ?? []) {
      if (!this.players.has(voter) || !counts.has(target)) continue;
      counts.set(target, counts.get(target) + 1);
      voteCount++;
    }
    const most = Math.max(0, ...counts.values());
    const topStories = most ? entries.filter(e => counts.get(e.id) === most).map(e => e.id) : [];
    const byOwner = new Map(entries.map(e => [e.owner, counts.get(e.id)]));
    const ranking = [];
    for (const [id, base] of s.records) {
      if (!this.players.has(id)) continue;
      const votes = byOwner.get(id) ?? 0;
      const bonus = votes * WHISPER_POINTS;
      if (bonus) this.whisperGain(id, bonus);
      ranking.push({ id, base, votes, bonus, points: base + bonus });
    }
    ranking.sort((a, b) => b.points - a.points);
    ranking.forEach((row, i) => {
      row.rank = i && row.points === ranking[i - 1].points ? ranking[i - 1].rank : i + 1;
    });
    this.go({ ...s, phase: 'results', pageStartedAt: Date.now(), paused: false, ballots: undefined, memorySelections: new Map(), ranking, topStories, voteCount });
  },

  whispersView(viewer, base) {
    const s = this.scene;
    const out = { ...base, mode: s.mode, date: s.date, step: s.step, steps: s.steps, paused: s.paused,
      remainingMs: s.remainingMs, pageStartedAt: s.pageStartedAt, players: s.roster.filter((id) => this.players.has(id)), playing: s.roster.includes(viewer) && this.players.has(viewer) };
    if (largePhone(s, viewer)) delete out.players;
    if (PLAY.includes(s.phase)) {
      out.progress = s.roster.filter((id) => this.players.has(id)).map((id) => ({ id, done: !!s.assignments.get(id)?.done, connected: !!this.players.get(id)?.connected }));
      out.completed = out.progress.filter((p) => p.done).length; out.count = out.progress.length;
      if (largePhone(s, viewer)) { delete out.progress; delete out.players; }
      const draft = s.assignments.get(viewer);
      if (draft && this.players.has(viewer)) {
        const { chainId, ...mine } = draft;
        out.mine = { ...mine, draft: mine.text };
      }
      return out;
    }
    if (s.phase === 'reveal') {
      out.storyIndex = s.storyIndex; out.storyCount = s.chains.length; out.revealIndex = s.revealIndex;
      out.storyComplete = s.revealIndex === s.steps - 1;
      out.story = storyView(s.chains[s.storyIndex], s.revealIndex + 1);
      if (!largePhone(s, viewer)) out.memories = s.chains.slice(0, s.storyIndex + (out.storyComplete ? 1 : 0)).map((c) => storyView(c));
      out.reactions = s.reactions.filter((r) => this.players.has(r.id) && Date.now() - r.at < 4500);
    } else {
      out.votePoints = WHISPER_POINTS;
      if (s.phase === 'vote') {
        out.entries = this.whisperEntries().filter(e => e.owner !== viewer).map(({ owner, ...entry }) => entry);
        if (largePhone(s, viewer)) {
          out.entries = out.entries.map(({ id, number }) => ({ id, number }));
          out.numberedVote = true;
        }
        if (out.playing) {
          out.ballotDone = s.ballots.has(viewer);
          if (out.ballotDone) out.myVote = s.ballots.get(viewer);
        }
        const here = s.roster.filter(id => this.players.get(id)?.connected);
        out.voted = here.filter(id => s.ballots.has(id)).length;
        out.voters = here.length;
      } else {
        if (!largePhone(s, viewer)) out.memories = s.chains.map(c => storyView(c));
        out.ranking = s.ranking;
        if (largePhone(s, viewer)) {
          out.memoryIndex = s.chains.map(({ id, owner }, index) => ({ id, owner, number: index + 1 }));
          const selected = s.chains.find(story => story.id === s.memorySelections.get(viewer))
            ?? s.chains.find(story => story.owner === viewer) ?? s.chains[0];
          out.memories = selected ? [storyView(selected)] : [];
          const mine = s.ranking.find(row => row.id === viewer);
          out.ranking = mine ? [mine] : [];
          out.sharedRank = !!mine && s.ranking.some(row => row.id !== viewer && row.rank === mine.rank);
        }
        out.topStories = s.topStories;
        out.voteCount = s.voteCount;
      }
    }
    return out;
  },

  whispersCleanup() {
    for (const art of this.whispersAssets ?? []) this.gallery.delete(art);
    this.whispersAssets = new Set();
  },
};
