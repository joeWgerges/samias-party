import { html, useState, useEffect, useLayoutEffect, useRef } from '/vendor/preact.js';
import { useSeconds, Knit, byId, ordinal, normalizeRoom } from '/shared.js';
import { SHEET, PAPER, INKS, INK_NAMES, SIZES, inkStroke } from '/ink.js';
import { WHISPERS_REACTIONS } from '/whispers-rules.js';
import { AnimatedDrawing, MemoryButton, whisperArtUrl } from '/whispers-memory.js';

const REACTIONS = WHISPERS_REACTIONS;
const draftKey = (room, id) => `samias-whisper-${normalizeRoom(room)}-${id}`;
const restore = (room, id) => { try { return JSON.parse(sessionStorage.getItem(draftKey(room, id))); } catch { return null; } };
const save = (room, id, value) => { try { sessionStorage.setItem(draftKey(room, id), JSON.stringify(value)); } catch { /* drawing remains in memory and on the server */ } };
const clearDraft = (room, id) => { try { sessionStorage.removeItem(draftKey(room, id)); } catch {} };

function Clock({ s }) {
  const value = useSeconds(s.endsAt);
  const left = s.paused ? Math.ceil((s.remainingMs ?? 0) / 1000) : value;
  return left == null ? null : html`<span class="timer" role="timer" aria-label=${`${left} seconds${s.paused ? ', paused' : ''}`}>${left}</span>`;
}
function ReadAloud({ text }) {
  const [notice, setNotice] = useState(false);
  const speak = () => {
    setNotice(true);
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en';
    utterance.rate = .9;
    speechSynthesis.speak(utterance);
  };
  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  return html`<div class="whisper-private-read"><button type="button" class="whisper-read" aria-label="Read private prompt aloud" onClick=${speak}>🔊</button>
    ${notice && html`<p class="whisper-help" role="status">This plays on your phone. Use headphones or ask an adult to help keep it secret.</p>`}</div>`;
}
function Header({ s, title }) {
  return html`<header><div><p class="kicker">Christmas Whispers · Step ${s.step + 1} of ${s.steps}${s.paused ? ' · Paused' : ''}</p><h1>${title}</h1></div><${Clock} s=${s} /></header>`;
}
function Wait({ s, title = 'Sent to the next artist!' }) {
  return html`<main class="screen whisper-phone whisper-wait"><${Knit} name="pencil" color="#F7ECD6" /><h1>${title}</h1>
    <p>Your part is locked. Watch the TV while the family finishes.</p><p class="kicker">${s.completed ?? 0} of ${s.count ?? 0} ready</p><${Clock} s=${s} /></main>`;
}

function TextTurn({ view, send }) {
  const s = view.scene, mine = s.mine;
  const author = s.phase === 'author';
  const [text, setText] = useState(() => restore(view.roomCode, mine.entryId)?.text ?? mine.draft ?? '');
  const change = (value) => {
    const cleaned = value.slice(0, 140);
    setText(cleaned); save(view.roomCode, mine.entryId,{text:cleaned});
    send({t:'whisperText',sceneId:view.sceneId,text:cleaned});
  };
  const submit = (event) => { event.preventDefault(); if (text.trim()) send({t:'whisperSubmit',sceneId:view.sceneId,text:text.trim()}); };
  const live = useRef(); live.current={text,view,send};
  useEffect(() => {
    const retry=()=>{const latest=live.current;if(!latest.view.scene.mine?.done)latest.send({t:'whisperText',sceneId:latest.view.sceneId,text:latest.text});};
    window.addEventListener('party-rejoined',retry);
    return ()=>window.removeEventListener('party-rejoined',retry);
  }, []);
  useEffect(() => { if (mine.done) clearDraft(view.roomCode, mine.entryId); }, [mine.done]);
  useEffect(() => () => clearDraft(view.roomCode, mine.entryId), []);
  if (mine.done) return html`<${Wait} s=${s} title=${author ? 'Your story is ready!' : 'Your guess is locked!'} />`;
  return html`<main class=${`screen whisper-phone ${author ? 'whisper-author' : 'whisper-guess'} ${s.mode === 'little' ? 'whisper-little' : ''}`}>
    <${Header} s=${s} title=${author ? 'Start a funny story' : 'What is this?'} />
    ${author ? html`<p>Pick an idea or write your own. Keep it family-friendly and easy to draw.</p>
      <div class="whisper-suggestions">${(mine.suggestions ?? []).map((prompt) => html`<button type="button" key=${prompt} aria-pressed=${text === prompt} onClick=${() => change(prompt)}>${prompt}</button>`)}</div>`
      : mine.noDrawing ? html`<section class="patch">The drawing didn’t arrive in time. Imagine a funny scene to keep the story going!</section>`
      : html`<img class="whisper-art" src=${whisperArtUrl(mine.art, view.roomCode)} alt="The drawing to guess" /><p>Write what you think the picture shows. Spelling doesn’t affect points.</p>`}
    <form onSubmit=${submit}><label for="whisper-text">${author ? 'Starting sentence' : 'Your guess'}</label>
      <textarea id="whisper-text" value=${text} maxlength="140" spellcheck="false" onInput=${(e) => change(e.target.value)} placeholder=${author ? 'A penguin delivering pizza…' : 'I think it is…'} />
      <button class="primary" type="submit" disabled=${!text.trim()}>${author ? 'Send sentence' : 'Submit guess'}</button>
    </form>
    ${s.mode === 'little' && text.trim() && html`<div class="whisper-prompt"><${ReadAloud} text=${text} /><p class="whisper-help">Read privately with headphones or ask an adult.</p></div>`}
  </main>`;
}

function DrawingTurn({ view, send }) {
  const s = view.scene, mine = s.mine;
  const canvas = useRef();
  const [tool, setTool] = useState({c:0,w:1});
  const [, renderTools] = useState(0);
  const padRef = useRef(null);
  if (!padRef.current) padRef.current = { strokes: restore(view.roomCode, mine.entryId)?.strokes ?? structuredClone(mine.strokes ?? []), pen: null, k: Date.now(), dirty: false };
  const pad = padRef.current;
  pad.tool = tool; pad.done = mine.done;
  const current = useRef(); current.current = {view,send};
  const paint = () => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle=PAPER;ctx.fillRect(0,0,SHEET,SHEET);
    pad.strokes.forEach((stroke)=>inkStroke(ctx,stroke));
    renderTools((n)=>n+1);
  };
  const flush = () => {
    if (pad.done || !pad.dirty) return;
    save(view.roomCode, mine.entryId,{strokes:pad.strokes});
    const {view:v,send:sendNow}=current.current;
    sendNow({t:'whisperSync',sceneId:v.sceneId,strokes:pad.strokes});
    pad.dirty=false;
  };
  // Snapshots are idempotent, so retries after a dropped connection cannot duplicate ink.
  useEffect(() => {
    paint();
    if (pad.strokes.length) pad.dirty=true;
    const timer=setInterval(flush,300);
    const retry=()=>{pad.dirty=true;flush();};
    window.addEventListener('party-rejoined',retry);
    return ()=>{clearInterval(timer);window.removeEventListener('party-rejoined',retry);clearDraft(view.roomCode, mine.entryId);};
  }, []);
  useEffect(() => {
    if (mine.done) clearDraft(view.roomCode, mine.entryId);
  }, [mine.strokes, mine.done]);
  const spot=(e)=>{const box=canvas.current.getBoundingClientRect();return [(e.clientX-box.left)/box.width*SHEET,(e.clientY-box.top)/box.height*SHEET].map((n)=>Math.max(0,Math.min(SHEET,Math.round(n))));};
  const down=(e)=>{
    e.preventDefault();if(pad.done||pad.pen||pad.strokes.length>=600)return;
    try{canvas.current.setPointerCapture(e.pointerId);}catch{}
    const stroke={k:++pad.k,...pad.tool,p:spot(e)};
    pad.pen={id:e.pointerId,stroke};pad.strokes.push(stroke);pad.dirty=true;
    inkStroke(canvas.current.getContext('2d'),stroke);
  };
  const move=(e)=>{
    if(pad.pen?.id!==e.pointerId)return;e.preventDefault();
    if(pad.strokes.reduce((n,stroke)=>n+stroke.p.length,0)>=15996)return;
    const stroke=pad.pen.stroke;
    const events=e.getCoalescedEvents?.()??[];
    for(const point of events.length?events:[e]){
      if(pad.strokes.reduce((n,stroke)=>n+stroke.p.length,0)>=15998)break;
      const [x,y]=spot(point),[a,b]=stroke.p.slice(-2);
      if(Math.hypot(x-a,y-b)<4)continue;
      stroke.p.push(x,y);inkStroke(canvas.current.getContext('2d'),{...stroke,p:[a,b,x,y]});
    }
    pad.dirty=true;
  };
  const up=(e)=>{if(pad.pen?.id!==e.pointerId)return;pad.pen=null;flush();renderTools((n)=>n+1);};
  const undo=()=>{pad.pen=null;pad.strokes.pop();pad.dirty=true;flush();paint();};
  const clear=()=>{pad.pen=null;pad.strokes=[];pad.dirty=true;flush();paint();};
  const done=()=>{pad.pen=null;flush();send({t:'whisperDone',sceneId:view.sceneId});};
  if(mine.done)return html`<${Wait} s=${s} title="Your masterpiece is ready!" />`;
  return html`<main class=${`screen whisper-phone whisper-draw ${s.mode==='little'?'whisper-little':''}`}>
    <${Header} s=${s} title="Draw this!" />
    <section class="patch whisper-prompt"><p>${mine.prompt}</p>${s.mode==='little'&&html`<${ReadAloud} text=${mine.prompt} />`}</section>
    <p class="whisper-help">Pictures only. Leave letters and numbers out.${s.mode==='little'?' Use headphones for read-aloud or ask an adult.':''}</p>
    <div class="whisper-easel"><canvas ref=${canvas} width=${SHEET} height=${SHEET} aria-label="Drawing pad" onPointerDown=${down} onPointerMove=${move} onPointerUp=${up} onPointerCancel=${up} onContextMenu=${(e)=>e.preventDefault()} /></div>
    <div class="whisper-palette" role="group" aria-label="Drawing colors">${INKS.map((ink,c)=>html`<button type="button" key=${c} class=${ink===PAPER?'whisper-eraser':''} style=${`--ink-color:${ink}`} aria-label=${INK_NAMES[c]} aria-pressed=${tool.c===c} onClick=${()=>setTool({...tool,c})}>${ink===PAPER?'⌫':''}</button>`)}</div>
    <div class="whisper-tools">${SIZES.map((size,w)=>html`<button type="button" key=${w} class="whisper-size" aria-label=${['Thin','Medium','Thick'][w]} aria-pressed=${tool.w===w} onClick=${()=>setTool({...tool,w})}><i style=${`width:${6+w*5}px;height:${6+w*5}px`} /></button>`)}
      <button type="button" onClick=${undo} disabled=${!pad.strokes.length}>Undo</button><button type="button" onClick=${clear} disabled=${!pad.strokes.length}>Clear</button></div>
    <button class="primary" disabled=${!pad.strokes.some((stroke) => INKS[stroke.c] !== PAPER)} onClick=${done}>Finished drawing</button>
  </main>`;
}

function ReactionButtons({ view, send }) {
  const [last,setLast]=useState(0);
  const [now,setNow]=useState(Date.now());
  useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),500);return()=>clearInterval(t);},[]);
  return html`<div class="whisper-reactions">${Object.entries(REACTIONS).map(([kind,{icon,label}])=>html`<button type="button" key=${kind} disabled=${!view.scene.playing || now-last<1200} onClick=${()=>{setLast(Date.now());send({t:'whisperReact',sceneId:view.sceneId,kind});}}><span aria-hidden="true">${icon}</span>${label}</button>`)}</div>`;
}
function Reveal({ view, send }) {
  const s=view.scene,who=byId(view),entry=s.story?.steps?.at(-1);
  return html`<main class="screen whisper-phone"><p class="kicker">Story ${s.storyIndex+1} of ${s.storyCount}</p><h1>Watch the whispers!</h1>
    ${entry&&html`<p>${who(entry.player).name}${entry.type==='draw'?' drew…':' wrote…'}</p>${entry.type==='draw'?html`<${AnimatedDrawing} room=${view.roomCode} art=${entry.art} />`:html`<section class="patch whisper-reveal-prompt">${entry.text}</section>`}`}
    <${ReactionButtons} view=${view} send=${send} />
    ${s.storyComplete&&html`<${MemoryButton} room=${view.roomCode} key=${s.story.id} story=${s.story} players=${view.players} date=${s.date} />`}
    <p class="whisper-help">${s.storyCount > 24 ? 'The whole story is on TV. The admin can also reveal it step by step.' : 'The admin advances the story on the TV.'}</p>
  </main>`;
}

function Voting({ view, send }) {
  const s = view.scene;
  const entries = s.entries ?? [];
  if (s.ballotDone) return html`<main class="screen whisper-phone whisper-vote-saved">
    <${Knit} name="heart" color="#F7ECD6" />
    <h1>${s.myVote == null ? 'Vote skipped' : 'Vote saved'}</h1>
    <p>${s.myVote == null ? 'You’re all set. The family is finishing.' : 'Your favorite is in. Let’s see what the family picked!'}</p>
    <p class="kicker">${s.voted ?? 0} of ${s.voters ?? 0} ready</p><${Clock} s=${s} />
  </main>`;
  const vote = (target) => send({ t: 'whisperVote', sceneId: view.sceneId, target });
  return html`<main class="screen whisper-phone whisper-vote">
    <header><h1>Which story was funniest?</h1><${Clock} s=${s} /></header>
    <p class="whisper-vote-instructions">${entries.length > 6 ? 'Tap the story number you liked on TV.' : 'Tap one story to vote.'} Your own story is left out.</p>
    <button class="quiet whisper-skip-vote" onClick=${() => vote(null)}>Skip vote</button>
    ${!entries.length && html`<section class="patch">No other stories to vote for this time. Tap Skip vote to continue.</section>`}
    <div class=${`whisper-vote-list ${entries.length > 6 ? 'whisper-quick-grid' : ''} ${s.numberedVote ? 'whisper-number-grid' : ''}`}>${entries.map((entry, index) => {
      const number = entry.number ?? index + 1;
      return html`<button type="button" key=${entry.id} aria-label=${`Vote for story ${number}`} onClick=${() => vote(entry.id)}>
        ${entry.art && html`<img class="whisper-story-thumb" src=${whisperArtUrl(entry.art, view.roomCode)} alt=${`Drawing from story ${number}`} loading="lazy" />`}
        <span class="whisper-story-copy"><strong>Story ${number}</strong>
          ${!s.numberedVote && html`<span class="whisper-story-original"><small>Started with</small>${entry.original || 'A Christmas mystery'}</span>
          <span class="whisper-story-final"><small>Ended with</small>${entry.final || 'A Christmas mystery'}</span>`}
        </span>
      </button>`;
    })}</div>
  </main>`;
}
function Memories({ view, send }) {
  const s = view.scene, memories = s.memories ?? [], index = s.memoryIndex ?? memories;
  const [selectedId, setSelectedId] = useState(() => (s.memoryIndex ? memories[0]?.id : memories.find((story) => story.owner === view.me.id)?.id) ?? memories[0]?.id ?? '');
  if (!memories.length) return null;
  const story = memories.find((entry) => entry.id === selectedId) ?? (s.memoryIndex ? null : memories[0]);
  const selectedNumber = index.findIndex((entry) => entry.id === selectedId) + 1;
  const who = byId(view);
  return html`<section class="whisper-memory-picker">
    <h2>Save a family memory</h2>
    <label for="whisper-memory-select">Choose a story</label>
    <select id="whisper-memory-select" value=${selectedId} onChange=${(event) => { setSelectedId(event.target.value); if (s.memoryIndex) send({ t: 'whisperMemory', sceneId: view.sceneId, storyId: event.target.value }); }}>
      ${index.map((entry, index) => html`<option key=${entry.id} value=${entry.id}>Story ${index + 1} · ${who(entry.owner).name}</option>`)}
    </select>
    <p class="whisper-help">Story ${selectedNumber} includes every sentence and drawing.</p>
    ${story ? html`<${MemoryButton} room=${view.roomCode} key=${story.id} story=${story} players=${view.players} date=${s.date} />` : html`<p role="status">Opening your story…</p>`}
  </section>`;
}
function Results({ view, send }) {
  const s = view.scene;
  const ranking = s.ranking ?? [];
  const mine = ranking.find((row) => row.id === view.me.id);
  const shared = s.sharedRank || mine && ranking.filter((row) => row.rank === mine.rank).length > 1;
  const rank = !mine ? 'Family memories' : shared ? `Tied for ${ordinal(mine.rank)}` : `${ordinal(mine.rank)} place`;
  const turns = mine ? Math.round((mine.base ?? 0) / (s.votePoints ?? 50)) : 0;
  return html`<main class="screen whisper-phone whisper-results">
    <p class="kicker">Christmas Whispers · Final scores</p>
    <section class="patch whisper-my-result">
      <h1 class="whisper-my-rank">${rank}</h1>
      ${mine ? html`<strong class="whisper-my-points">+${mine.points} <small>points this game</small></strong>
        <dl class="whisper-points-breakdown">
          <div><dt>Drawing & guessing <small>${turns} ${turns === 1 ? 'turn' : 'turns'} finished</small></dt><dd>+${mine.base ?? 0}</dd></div>
          <div><dt>Your story’s votes <small>${mine.votes ?? 0} ${(mine.votes ?? 0) === 1 ? 'vote' : 'votes'} received</small></dt><dd>+${mine.bonus ?? 0}</dd></div>
        </dl>` : html`<p>Enjoy the stories the family made together.</p>`}
    </section>
    <${Memories} view=${view} send=${send} />
  </main>`;
}
export function WhispersPhone({ view, send }) {
  const s=view.scene;
  useLayoutEffect(()=>window.scrollTo(0,0),[s.phase,s.step]);
  if(s.phase==='reveal')return html`<${Reveal} view=${view} send=${send} />`;
  if(s.phase==='vote')return s.playing ? html`<${Voting} view=${view} send=${send} />` : html`<${Wait} s=${s} title="Watch the family vote" />`;
  if(s.phase==='results')return html`<${Results} view=${view} send=${send} />`;
  if(!s.playing||!s.mine)return html`<${Wait} s=${s} title="Enjoy the family stories" />`;
  if(s.phase==='draw')return html`<${DrawingTurn} key=${s.mine.entryId} view=${view} send=${send} />`;
  return html`<${TextTurn} key=${s.mine.entryId} view=${view} send=${send} />`;
}
