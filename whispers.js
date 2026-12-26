import { randomUUID } from 'node:crypto';
import { shuffle } from './util.js';
import { suggestions } from './whispers-prompts.js';
import { addInk, INKS, PAPER } from './public/ink.js';
import { WHISPERS_MODES, WHISPERS_AWARDS, WHISPERS_REACTIONS } from './public/whispers-rules.js';

const PLAY = ['author', 'draw', 'guess'];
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
    this.go({ ...game, type: 'whispers', phase, step, assignments, paused: false, remainingMs: undefined }, WHISPERS_MODES[game.mode][`${phase}Ms`], () => this.whisperStageEnd());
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
    if (!automatic && s.phase !== 'author') this.whisperGain(id, 50);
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
      if (here.length && here.every((id) => s.ballotsDone.has(id))) this.whisperVoteResults();
    }
  },

  whispersAct(id, msg) {
    const s = this.scene;
    if (s.type !== 'whispers' || msg.sceneId !== this.sceneId || !this.players.get(id)?.connected || !s.roster.includes(id)) return;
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
      storyIndex: 0, revealIndex: 0, reactions: [], reactionAt: new Map() });
  },

  whispersControls() {
    const s = this.scene, end = { do: 'end', label: 'End game', quiet: true };
    if (PLAY.includes(s.phase) || s.phase === 'vote') return [
      { do: s.paused ? 'resume' : 'pause', label: s.paused ? 'Resume timer' : 'Pause timer' },
      ...(s.phase === 'vote' ? [{ do: 'finishVote', label: 'Finish voting', quiet: true }] : []), end];
    if (s.phase === 'reveal') {
      const complete = s.revealIndex === s.steps - 1, last = s.storyIndex === s.chains.length - 1;
      return [{ do: complete && last ? 'vote' : 'next', label: complete && last ? 'Vote for favorites' : complete ? 'Next story' : 'Next reveal' },
        ...(!complete ? [{ do: 'fast', label: 'Show whole story', quiet: true }] : []), end];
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
    else if (msg.do === 'next') {
      this.go(s.revealIndex < s.steps - 1 ? { ...s, revealIndex: s.revealIndex + 1 }
        : { ...s, storyIndex: s.storyIndex + 1, revealIndex: 0 });
    } else if (msg.do === 'vote') this.whisperVoteStart();
    else if (msg.do === 'finishVote') this.whisperVoteResults();
  },

  whisperCandidates() {
    const s = this.scene;
    return WHISPERS_AWARDS.map((category) => {
      const candidates = [];
      for (const chain of s.chains) {
        if (category.kind === 'story') {
          if (chain.steps[0].submitted && this.players.has(chain.owner)) candidates.push({ id: chain.id, owner: chain.owner,
            original: chain.steps[0].text, final: chain.steps.at(-1).text });
        } else chain.steps.forEach((e, index) => {
          if (!e.submitted || e.blank || (category.kind === 'drawing' ? e.type !== 'draw' : e.type !== 'text' || !index)) return;
          candidates.push({ id: e.id, owner: e.player, text: e.text, art: e.art,
            ...(category.kind === 'guess' ? { sourceArt: chain.steps[index - 1].art } : {}) });
        });
      }
      return { ...category, candidates: shuffle(candidates) };
    });
  },

  whisperVoteStart() {
    // Allow more browsing time when there are many drawings to compare.
    const votingMs = 60_000 + Math.max(0, this.scene.roster.length - 6) * 5_000;
    this.go({ ...this.scene, phase: 'vote', categories: this.whisperCandidates(), ballots: new Map(), ballotsDone: new Set(), paused: false }, votingMs, () => this.whisperVoteResults());
    this.whispersWaiting();
  },

  whisperBallot(id, msg) {
    const s = this.scene;
    if (s.ballotsDone.has(id)) return;
    if (!s.paused && Date.now() >= s.endsAt) return this.whisperVoteResults();
    const ballot = s.ballots.get(id) ?? {};
    if (msg.t === 'whisperVote') {
      const category = s.categories.find((c) => c.key === msg.category);
      if (!category || Object.hasOwn(ballot, category.key)) return;
      const target = category.candidates.find((c) => c.id === msg.target);
      if (msg.target !== null && (!target || target.owner === id || !this.players.has(target.owner))) return;
      ballot[category.key] = msg.target;
      s.ballots.set(id, ballot);
      // A single vote is private. Only the voter needs the updated ballot.
      return { t: 'view', view: this.view(id) };
    } else if (msg.t === 'whisperBallotDone') {
      if (!s.categories.every((c) => Object.hasOwn(ballot, c.key))) return;
      s.ballotsDone.add(id);
    } else return;
    this.whispersWaiting(); this.changed();
  },

  whisperVoteResults() {
    const s = this.scene;
    if (s.type !== 'whispers' || s.phase !== 'vote') return;
    const awards = s.categories.map((category) => {
      const counts = new Map(category.candidates.filter((c) => this.players.has(c.owner)).map((c) => [c.id, 0]));
      for (const [id, ballot] of s.ballots) if (this.players.has(id) && counts.has(ballot[category.key])) counts.set(ballot[category.key], counts.get(ballot[category.key]) + 1);
      const votes = Math.max(0, ...counts.values());
      const targets = votes ? category.candidates.filter((c) => counts.get(c.id) === votes).map((c) => c.id) : [];
      const ids = [...new Set(category.candidates.filter((c) => targets.includes(c.id) && this.players.has(c.owner)).map((c) => c.owner))];
      ids.forEach((id) => this.whisperGain(id, category.points));
      return { key: category.key, title: category.title, points: category.points, targets, ids, votes };
    });
    const ranking = [...s.records].filter(([id]) => this.players.has(id)).map(([id, points]) => ({ id, points })).sort((a,b) => b.points - a.points);
    this.go({ ...s, phase: 'results', paused: false, awards, ranking });
  },

  whispersView(viewer, base) {
    const s = this.scene;
    const out = { ...base, mode: s.mode, date: s.date, step: s.step, steps: s.steps, paused: s.paused,
      remainingMs: s.remainingMs, players: s.roster.filter((id) => this.players.has(id)), playing: s.roster.includes(viewer) && this.players.has(viewer) };
    if (PLAY.includes(s.phase)) {
      out.progress = s.roster.filter((id) => this.players.has(id)).map((id) => ({ id, done: !!s.assignments.get(id)?.done, connected: !!this.players.get(id)?.connected }));
      out.completed = out.progress.filter((p) => p.done).length; out.count = out.progress.length;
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
      out.memories = s.chains.slice(0, s.storyIndex + (out.storyComplete ? 1 : 0)).map((c) => storyView(c));
      out.reactions = s.reactions.filter((r) => this.players.has(r.id) && Date.now() - r.at < 4500);
    } else {
      if (s.phase === 'vote') {
        out.categories = s.categories.map(({ candidates, ...category }) => ({ ...category,
          candidates: candidates.map(({ owner, ...candidate }) => ({ ...candidate, eligible: owner !== viewer && this.players.has(owner) })) }));
        out.myVotes = s.ballots.get(viewer) ?? {};
        out.ballotDone = s.ballotsDone.has(viewer);
        out.voted = [...s.ballotsDone].filter((id) => this.players.get(id)?.connected).length;
        out.voters = s.roster.filter((id) => this.players.get(id)?.connected).length;
      } else {
        out.memories = s.chains.map((c) => storyView(c));
        out.awards = s.awards;
        out.ranking = s.ranking;
      }
    }
    return out;
  },

  whispersCleanup() {
    for (const art of this.whispersAssets ?? []) this.gallery.delete(art);
    this.whispersAssets = new Set();
  },
};
