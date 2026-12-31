import { html, useState, useEffect, useLayoutEffect, useRef } from '/vendor/preact.js';
import { useSeconds, Knit, normalizeRoom } from '/shared.js';
import { SHEET, PAPER, INKS, INK_NAMES, SIZES, inkStroke } from '/ink.js';
import { WHISPERS_REACTIONS } from '/whispers-rules.js';
import { AnimatedDrawing, MemoryButton, whisperArtUrl } from '/whispers-memory.js';
import { useLang, ui, speechLang, tOrd, tPlace, tWhisper } from '/i18n.js';

const REACTIONS = WHISPERS_REACTIONS;
const draftKey = (room, id) => `samias-whisper-${normalizeRoom(room)}-${id}`;
const restore = (room, id) => { try { return JSON.parse(sessionStorage.getItem(draftKey(room, id))); } catch { return null; } };
const save = (room, id, value) => { try { sessionStorage.setItem(draftKey(room, id), JSON.stringify(value)); } catch { /* drawing remains in memory and on the server */ } };
const clearDraft = (room, id) => { try { sessionStorage.removeItem(draftKey(room, id)); } catch {} };

const phoneById = (view) => {
  const u = ui();
  const m = new Map(view.players.map((p) => [p.id, p]));
  return (id) => m.get(id) ?? { id, name: u ? u.someoneLeft : 'Someone who left', color: '#4B5563', motif: 'star' };
};

function Clock({ s }) {
  const u = ui();
  const value = useSeconds(s.endsAt);
  const left = s.paused ? Math.ceil((s.remainingMs ?? 0) / 1000) : value;
  return left == null ? null : html`<span class="timer" role="timer" aria-label=${`${left} seconds${s.paused ? `, ${u ? u.paused : 'paused'}` : ''}`}>${left}</span>`;
}
function ReadAloud({ text }) {
  const u = ui();
  const [notice, setNotice] = useState(false);
  const speak = () => {
    setNotice(true);
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = speechLang();
    utterance.rate = 0.9;
    speechSynthesis.speak(utterance);
  };
  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  return html`<div class="whisper-private-read"><button type="button" class="whisper-read" aria-label=${u ? u.whispersReadAria : 'Read private prompt aloud'} onClick=${speak}>🔊</button>
    ${notice && html`<p class="whisper-help" role="status">${u ? u.whispersReadHelp : 'This plays on your phone. Use headphones or ask an adult to help keep it secret.'}</p>`}</div>`;
}
function Header({ s, title }) {
  const u = ui();
  return html`<header><div><p class="kicker">${u ? u.whispersHeader(s.step + 1, s.steps, s.paused) : `Christmas Whispers · Step ${s.step + 1} of ${s.steps}${s.paused ? ' · Paused' : ''}`}</p><h1>${title}</h1></div><${Clock} s=${s} /></header>`;
}
function Wait({ s, title }) {
  const u = ui();
  const resolvedTitle = title ?? (u ? u.whispersSentNext : 'Sent to the next artist!');
  return html`<main class="screen whisper-phone whisper-wait"><${Knit} name="pencil" color="#F7ECD6" /><h1>${resolvedTitle}</h1>
    <p>${u ? u.whispersPartLocked : 'Your part is locked. Watch the TV while the family finishes.'}</p><p class="kicker">${u ? u.whispersReadyCount(s.completed ?? 0, s.count ?? 0) : `${s.completed ?? 0} of ${s.count ?? 0} ready`}</p><${Clock} s=${s} /></main>`;
}

function TextTurn({ view, send }) {
  const lang = useLang();
  const u = ui();
  const s = view.scene, mine = s.mine;
  const author = s.phase === 'author';
  const suggestions = mine.suggestions ?? [];
  const saved = restore(view.roomCode, mine.entryId);
  const [pickedEn, setPickedEn] = useState(() => saved?.pickedEn ?? (suggestions.includes(mine.draft) ? mine.draft : null));
  const [text, setText] = useState(() => {
    if (saved?.pickedEn) return tWhisper(saved.pickedEn);
    const raw = saved?.text ?? mine.draft ?? '';
    return suggestions.includes(raw) ? tWhisper(raw) : raw;
  });

  useEffect(() => {
    if (pickedEn) setText(tWhisper(pickedEn));
  }, [lang, pickedEn]);

  const toWire = (displayVal, currentPicked) => {
    if (currentPicked && displayVal.trim() === tWhisper(currentPicked).trim()) return currentPicked;
    for (const en of suggestions) {
      if (displayVal.trim() === tWhisper(en).trim()) return en;
    }
    return displayVal;
  };

  const pickSuggestion = (enPrompt) => {
    const display = tWhisper(enPrompt).slice(0, 140);
    setPickedEn(enPrompt);
    setText(display);
    save(view.roomCode, mine.entryId, { text: display, pickedEn: enPrompt });
    send({ t: 'whisperText', sceneId: view.sceneId, text: enPrompt });
  };

  const change = (value) => {
    const cleaned = value.slice(0, 140);
    const matchedEn = suggestions.find((en) => cleaned.trim() === tWhisper(en).trim()) ?? null;
    setPickedEn(matchedEn);
    setText(cleaned);
    save(view.roomCode, mine.entryId, { text: cleaned, pickedEn: matchedEn });
    send({ t: 'whisperText', sceneId: view.sceneId, text: toWire(cleaned, matchedEn) });
  };
  const submit = (event) => {
    event.preventDefault();
    if (text.trim()) {
      const wire = toWire(text.trim(), pickedEn).trim();
      send({ t: 'whisperSubmit', sceneId: view.sceneId, text: wire });
    }
  };
  const live = useRef();
  live.current = { text, pickedEn, view, send };
  useEffect(() => {
    const retry = () => {
      const latest = live.current;
      if (!latest.view.scene.mine?.done) {
        latest.send({ t: 'whisperText', sceneId: latest.view.sceneId, text: toWire(latest.text, latest.pickedEn) });
      }
    };
    window.addEventListener('party-rejoined', retry);
    return () => window.removeEventListener('party-rejoined', retry);
  }, []);
  useEffect(() => { if (mine.done) clearDraft(view.roomCode, mine.entryId); }, [mine.done]);
  useEffect(() => () => clearDraft(view.roomCode, mine.entryId), []);
  if (mine.done) return html`<${Wait} s=${s} title=${author ? (u ? u.whispersStoryReady : 'Your story is ready!') : (u ? u.whispersGuessLocked : 'Your guess is locked!')} />`;
  return html`<main class=${`screen whisper-phone ${author ? 'whisper-author' : 'whisper-guess'} ${s.mode === 'little' ? 'whisper-little' : ''}`}>
    <${Header} s=${s} title=${author ? (u ? u.whispersStartStory : 'Start a funny story') : (u ? u.whispersWhatIsThis : 'What is this?')} />
    ${author ? html`<p>${u ? u.whispersAuthorHelp : 'Pick an idea or write your own. Keep it family-friendly and easy to draw.'}</p>
      <div class="whisper-suggestions">${suggestions.map((enPrompt) => {
        const displayPrompt = tWhisper(enPrompt);
        return html`<button type="button" key=${enPrompt} aria-pressed=${pickedEn === enPrompt || text === displayPrompt} onClick=${() => pickSuggestion(enPrompt)}>${displayPrompt}</button>`;
      })}</div>`
      : mine.noDrawing ? html`<section class="patch">${u ? u.whispersNoDrawing : 'The drawing didn’t arrive in time. Imagine a funny scene to keep the story going!'}</section>`
      : html`<img class="whisper-art" src=${whisperArtUrl(mine.art, view.roomCode)} alt=${u ? u.whispersWhatIsThis : 'The drawing to guess'} /><p>${u ? u.whispersGuessHelp : 'Write what you think the picture shows. Spelling doesn’t affect points.'}</p>`}
    <form onSubmit=${submit}><label for="whisper-text">${author ? (u ? u.whispersStartLabel : 'Starting sentence') : (u ? u.whispersYourGuess : 'Your guess')}</label>
      <textarea id="whisper-text" value=${text} maxlength="140" spellcheck="false" onInput=${(e) => change(e.target.value)} placeholder=${author ? (u ? u.whispersAuthorPh : 'A penguin delivering pizza…') : (u ? u.whispersGuessPh : 'I think it is…')} />
      <button class="primary" type="submit" disabled=${!text.trim()}>${author ? (u ? u.whispersSendSentence : 'Send sentence') : (u ? u.whispersSubmitGuess : 'Submit guess')}</button>
    </form>
    ${s.mode === 'little' && text.trim() && html`<div class="whisper-prompt"><${ReadAloud} text=${text} /><p class="whisper-help">${u ? u.whispersReadShortHelp : 'Read privately with headphones or ask an adult.'}</p></div>`}
  </main>`;
}

function DrawingTurn({ view, send }) {
  const u = ui();
  const s = view.scene, mine = s.mine;
  const canvas = useRef();
  const [tool, setTool] = useState({ c: 0, w: 1 });
  const [, renderTools] = useState(0);
  const padRef = useRef(null);
  if (!padRef.current) padRef.current = { strokes: restore(view.roomCode, mine.entryId)?.strokes ?? structuredClone(mine.strokes ?? []), pen: null, k: Date.now(), dirty: false };
  const pad = padRef.current;
  pad.tool = tool; pad.done = mine.done;
  const current = useRef(); current.current = { view, send };
  const paint = () => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = PAPER; ctx.fillRect(0, 0, SHEET, SHEET);
    pad.strokes.forEach((stroke) => inkStroke(ctx, stroke));
    renderTools((n) => n + 1);
  };
  const flush = () => {
    if (pad.done || !pad.dirty) return;
    save(view.roomCode, mine.entryId, { strokes: pad.strokes });
    const { view: v, send: sendNow } = current.current;
    sendNow({ t: 'whisperSync', sceneId: v.sceneId, strokes: pad.strokes });
    pad.dirty = false;
  };
  // Snapshots are idempotent, so retries after a dropped connection cannot duplicate ink.
  useEffect(() => {
    paint();
    if (pad.strokes.length) pad.dirty = true;
    const timer = setInterval(flush, 300);
    const retry = () => { pad.dirty = true; flush(); };
    window.addEventListener('party-rejoined', retry);
    return () => { clearInterval(timer); window.removeEventListener('party-rejoined', retry); clearDraft(view.roomCode, mine.entryId); };
  }, []);
  useEffect(() => {
    if (mine.done) clearDraft(view.roomCode, mine.entryId);
  }, [mine.strokes, mine.done]);
  const spot = (e) => { const box = canvas.current.getBoundingClientRect(); return [((e.clientX - box.left) / box.width) * SHEET, ((e.clientY - box.top) / box.height) * SHEET].map((n) => Math.max(0, Math.min(SHEET, Math.round(n)))); };
  const down = (e) => {
    e.preventDefault(); if (pad.done || pad.pen || pad.strokes.length >= 600) return;
    try { canvas.current.setPointerCapture(e.pointerId); } catch {}
    const stroke = { k: ++pad.k, ...pad.tool, p: spot(e) };
    pad.pen = { id: e.pointerId, stroke }; pad.strokes.push(stroke); pad.dirty = true;
    inkStroke(canvas.current.getContext('2d'), stroke);
  };
  const move = (e) => {
    if (pad.pen?.id !== e.pointerId) return; e.preventDefault();
    if (pad.strokes.reduce((n, stroke) => n + stroke.p.length, 0) >= 15996) return;
    const stroke = pad.pen.stroke;
    const events = e.getCoalescedEvents?.() ?? [];
    for (const point of events.length ? events : [e]) {
      if (pad.strokes.reduce((n, stroke) => n + stroke.p.length, 0) >= 15998) break;
      const [x, y] = spot(point), [a, b] = stroke.p.slice(-2);
      if (Math.hypot(x - a, y - b) < 4) continue;
      stroke.p.push(x, y); inkStroke(canvas.current.getContext('2d'), { ...stroke, p: [a, b, x, y] });
    }
    pad.dirty = true;
  };
  const up = (e) => { if (pad.pen?.id !== e.pointerId) return; pad.pen = null; flush(); renderTools((n) => n + 1); };
  const undo = () => { pad.pen = null; pad.strokes.pop(); pad.dirty = true; flush(); paint(); };
  const clear = () => { pad.pen = null; pad.strokes = []; pad.dirty = true; flush(); paint(); };
  const done = () => { pad.pen = null; flush(); send({ t: 'whisperDone', sceneId: view.sceneId }); };
  if (mine.done) return html`<${Wait} s=${s} title=${u ? u.whispersMasterpiece : 'Your masterpiece is ready!'} />`;
  const promptText = tWhisper(mine.prompt);
  const inkNames = u?.inks ?? INK_NAMES;
  const sizeLabels = u ? [u.sketchThin, u.sketchMedium, u.sketchThick] : ['Thin', 'Medium', 'Thick'];
  return html`<main class=${`screen whisper-phone whisper-draw ${s.mode === 'little' ? 'whisper-little' : ''}`}>
    <${Header} s=${s} title=${u ? u.whispersDrawThis : 'Draw this!'} />
    <section class="patch whisper-prompt"><p>${promptText}</p>${s.mode === 'little' && html`<${ReadAloud} text=${promptText} />`}</section>
    <p class="whisper-help">${u ? u.whispersPicturesOnly(s.mode === 'little') : `Pictures only. Leave letters and numbers out.${s.mode === 'little' ? ' Use headphones for read-aloud or ask an adult.' : ''}`}</p>
    <div class="whisper-easel"><canvas ref=${canvas} width=${SHEET} height=${SHEET} aria-label=${u ? u.sketchDrawingPad : 'Drawing pad'} onPointerDown=${down} onPointerMove=${move} onPointerUp=${up} onPointerCancel=${up} onContextMenu=${(e) => e.preventDefault()} /></div>
    <div class="whisper-palette" role="group" aria-label=${u ? u.whispersColorsAria : 'Drawing colors'}>${INKS.map((ink, c) => html`<button type="button" key=${c} class=${ink === PAPER ? 'whisper-eraser' : ''} style=${`--ink-color:${ink}`} aria-label=${inkNames[c]} aria-pressed=${tool.c === c} onClick=${() => setTool({ ...tool, c })}>${ink === PAPER ? '⌫' : ''}</button>`)}</div>
    <div class="whisper-tools">${SIZES.map((size, w) => html`<button type="button" key=${w} class="whisper-size" aria-label=${sizeLabels[w]} aria-pressed=${tool.w === w} onClick=${() => setTool({ ...tool, w })}><i style=${`width:${6 + w * 5}px;height:${6 + w * 5}px`} /></button>`)}
      <button type="button" onClick=${undo} disabled=${!pad.strokes.length}>${u ? u.sketchUndo : 'Undo'}</button><button type="button" onClick=${clear} disabled=${!pad.strokes.length}>${u ? u.sketchClear : 'Clear'}</button></div>
    <button class="primary" disabled=${!pad.strokes.some((stroke) => INKS[stroke.c] !== PAPER)} onClick=${done}>${u ? u.whispersFinishedDrawing : 'Finished drawing'}</button>
  </main>`;
}

function ReactionButtons({ view, send }) {
  const u = ui();
  const [last, setLast] = useState(0);
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(t); }, []);
  return html`<div class="whisper-reactions">${Object.entries(REACTIONS).map(([kind, { icon, label }]) => html`<button type="button" key=${kind} disabled=${!view.scene.playing || now - last < 1200} onClick=${() => { setLast(Date.now()); send({ t: 'whisperReact', sceneId: view.sceneId, kind }); }}><span aria-hidden="true">${icon}</span>${u?.whispersReactions?.[kind] ?? label}</button>`)}</div>`;
}
function Reveal({ view, send }) {
  const u = ui();
  const s = view.scene, who = phoneById(view), entry = s.story?.steps?.at(-1);
  return html`<main class="screen whisper-phone"><p class="kicker">${u ? u.whispersStoryOf(s.storyIndex + 1, s.storyCount) : `Story ${s.storyIndex + 1} of ${s.storyCount}`}</p><h1>${u ? u.whispersWatch : 'Watch the whispers!'}</h1>
    ${entry && html`<p>${entry.type === 'draw' ? (u ? u.whispersDrew(who(entry.player).name) : `${who(entry.player).name} drew…`) : (u ? u.whispersWrote(who(entry.player).name) : `${who(entry.player).name} wrote…`)}</p>${entry.type === 'draw' ? html`<${AnimatedDrawing} room=${view.roomCode} art=${entry.art} />` : html`<section class="patch whisper-reveal-prompt">${tWhisper(entry.text)}</section>`}`}
    <${ReactionButtons} view=${view} send=${send} />
    ${s.storyComplete && html`<${MemoryButton} room=${view.roomCode} key=${s.story.id} story=${s.story} players=${view.players} date=${s.date} />`}
    <p class="whisper-help">${s.storyCount > 24 ? (u ? u.whispersAdminLarge : 'The whole story is on TV. The admin can also reveal it step by step.') : (u ? u.whispersAdminAdvances : 'The admin advances the story on the TV.')}</p>
  </main>`;
}

function Voting({ view, send }) {
  const u = ui();
  const s = view.scene;
  const entries = s.entries ?? [];
  if (s.ballotDone) return html`<main class="screen whisper-phone whisper-vote-saved">
    <${Knit} name="heart" color="#F7ECD6" />
    <h1>${s.myVote == null ? (u ? u.whispersVoteSkipped : 'Vote skipped') : (u ? u.whispersVoteSaved : 'Vote saved')}</h1>
    <p>${s.myVote == null ? (u ? u.whispersVoteSkippedBody : 'You’re all set. The family is finishing.') : (u ? u.whispersVoteSavedBody : 'Your favorite is in. Let’s see what the family picked!')}</p>
    <p class="kicker">${u ? u.whispersReadyCount(s.voted ?? 0, s.voters ?? 0) : `${s.voted ?? 0} of ${s.voters ?? 0} ready`}</p><${Clock} s=${s} />
  </main>`;
  const vote = (target) => send({ t: 'whisperVote', sceneId: view.sceneId, target });
  const fallbackMystery = u ? u.whispersMysteryFallback : 'A Christmas mystery';
  return html`<main class="screen whisper-phone whisper-vote">
    <header><h1>${u ? u.whispersWhichFunniest : 'Which story was funniest?'}</h1><${Clock} s=${s} /></header>
    <p class="whisper-vote-instructions">${u ? (entries.length > 6 ? u.whispersVoteInstMany : u.whispersVoteInstFew) : `${entries.length > 6 ? 'Tap the story number you liked on TV.' : 'Tap one story to vote.'} Your own story is left out.`}</p>
    <button class="quiet whisper-skip-vote" onClick=${() => vote(null)}>${u ? u.whispersSkipVote : 'Skip vote'}</button>
    ${!entries.length && html`<section class="patch">${u ? u.whispersNoOtherStories : 'No other stories to vote for this time. Tap Skip vote to continue.'}</section>`}
    <div class=${`whisper-vote-list ${entries.length > 6 ? 'whisper-quick-grid' : ''} ${s.numberedVote ? 'whisper-number-grid' : ''}`}>${entries.map((entry, index) => {
      const number = entry.number ?? index + 1;
      const storyLabel = u ? u.whispersStoryN(number) : `Story ${number}`;
      return html`<button type="button" key=${entry.id} aria-label=${`Vote for story ${number}`} onClick=${() => vote(entry.id)}>
        ${entry.art && html`<img class="whisper-story-thumb" src=${whisperArtUrl(entry.art, view.roomCode)} alt=${storyLabel} loading="lazy" />`}
        <span class="whisper-story-copy"><strong>${storyLabel}</strong>
          ${!s.numberedVote && html`<span class="whisper-story-original"><small>${u ? u.whispersStartedWith : 'Started with'}</small>${entry.original ? tWhisper(entry.original) : fallbackMystery}</span>
          <span class="whisper-story-final"><small>${u ? u.whispersEndedWith : 'Ended with'}</small>${entry.final ? tWhisper(entry.final) : fallbackMystery}</span>`}
        </span>
      </button>`;
    })}</div>
  </main>`;
}
function Memories({ view, send }) {
  const u = ui();
  const s = view.scene, memories = s.memories ?? [], index = s.memoryIndex ?? memories;
  const [selectedId, setSelectedId] = useState(() => (s.memoryIndex ? memories[0]?.id : memories.find((story) => story.owner === view.me.id)?.id) ?? memories[0]?.id ?? '');
  if (!memories.length) return null;
  const story = memories.find((entry) => entry.id === selectedId) ?? (s.memoryIndex ? null : memories[0]);
  const selectedNumber = index.findIndex((entry) => entry.id === selectedId) + 1;
  const who = phoneById(view);
  return html`<section class="whisper-memory-picker">
    <h2>${u ? u.whispersSaveMemoryTitle : 'Save a family memory'}</h2>
    <label for="whisper-memory-select">${u ? u.whispersChooseStory : 'Choose a story'}</label>
    <select id="whisper-memory-select" value=${selectedId} onChange=${(event) => { setSelectedId(event.target.value); if (s.memoryIndex) send({ t: 'whisperMemory', sceneId: view.sceneId, storyId: event.target.value }); }}>
      ${index.map((entry, idx) => html`<option key=${entry.id} value=${entry.id}>${u ? u.whispersStoryN(idx + 1) : `Story ${idx + 1}`} · ${who(entry.owner).name}</option>`)}
    </select>
    <p class="whisper-help">${u ? u.whispersIncludesAll(selectedNumber) : `Story ${selectedNumber} includes every sentence and drawing.`}</p>
    ${story ? html`<${MemoryButton} room=${view.roomCode} key=${story.id} story=${story} players=${view.players} date=${s.date} />` : html`<p role="status">${u ? u.whispersOpeningStory : 'Opening your story…'}</p>`}
  </section>`;
}
function Results({ view, send }) {
  const u = ui();
  const s = view.scene;
  const ranking = s.ranking ?? [];
  const mine = ranking.find((row) => row.id === view.me.id);
  const shared = s.sharedRank || (mine && ranking.filter((row) => row.rank === mine.rank).length > 1);
  const rank = !mine ? (u ? u.whispersFamilyMemories : 'Family memories')
    : shared ? (u ? u.whispersTiedFor(tOrd(mine.rank)) : `Tied for ${tOrd(mine.rank)}`)
      : tPlace(mine.rank);
  const turns = mine ? Math.round((mine.base ?? 0) / (s.votePoints ?? 50)) : 0;
  return html`<main class="screen whisper-phone whisper-results">
    <p class="kicker">${u ? u.whispersFinalScores : 'Christmas Whispers · Final scores'}</p>
    <section class="patch whisper-my-result">
      <h1 class="whisper-my-rank">${rank}</h1>
      ${mine ? html`<strong class="whisper-my-points">+${mine.points} <small>${u ? u.whispersPointsThisGame : 'points this game'}</small></strong>
        <dl class="whisper-points-breakdown">
          <div><dt>${u ? u.whispersDrawGuessLabel : 'Drawing & guessing'} <small>${u ? u.whispersTurnsFinished(turns) : `${turns} ${turns === 1 ? 'turn' : 'turns'} finished`}</small></dt><dd>+${mine.base ?? 0}</dd></div>
          <div><dt>${u ? u.whispersStoryVotesLabel : 'Your story’s votes'} <small>${u ? u.whispersVotesReceived(mine.votes ?? 0) : `${mine.votes ?? 0} ${(mine.votes ?? 0) === 1 ? 'vote' : 'votes'} received`}</small></dt><dd>+${mine.bonus ?? 0}</dd></div>
        </dl>` : html`<p>${u ? u.whispersEnjoyStories : 'Enjoy the stories the family made together.'}</p>`}
    </section>
    <${Memories} view=${view} send=${send} />
  </main>`;
}
export function WhispersPhone({ view, send }) {
  const u = ui();
  const s = view.scene;
  useLayoutEffect(() => window.scrollTo(0, 0), [s.phase, s.step]);
  if (s.phase === 'reveal') return html`<${Reveal} view=${view} send=${send} />`;
  if (s.phase === 'vote') return s.playing ? html`<${Voting} view=${view} send=${send} />` : html`<${Wait} s=${s} title=${u ? u.whispersWatchVote : 'Watch the family vote'} />`;
  if (s.phase === 'results') return html`<${Results} view=${view} send=${send} />`;
  if (!s.playing || !s.mine) return html`<${Wait} s=${s} title=${u ? u.whispersEnjoyFamily : 'Enjoy the family stories'} />`;
  if (s.phase === 'draw') return html`<${DrawingTurn} key=${s.mine.entryId} view=${view} send=${send} />`;
  return html`<${TextTurn} key=${s.mine.entryId} view=${view} send=${send} />`;
}
