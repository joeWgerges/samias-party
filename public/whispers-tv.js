import { html, useEffect, useState } from '/vendor/preact.js';
import { byId, Person, Knit, useSeconds, serverNow } from '/shared.js';
import { speak, hush, sfx, drum, soundOn } from '/sound.js';
import { WHISPERS_MODES, WHISPERS_REACTIONS, whisperPage } from '/whispers-rules.js';
import { AnimatedDrawing, MemoryButton, whisperArtUrl } from '/whispers-memory.js';

const STEP = { author: 'Start a story', draw: 'Everybody draw!', guess: 'What is that drawing?' };
let laughterContext;
function chuckle() {
  if (!soundOn()) return;
  laughterContext ??= new AudioContext();
  const c=laughterContext;
  c.resume().then(() => {
    // Short breathy pulses, generated locally without a recording.
    const length=Math.ceil(c.sampleRate*.7),buffer=c.createBuffer(1,length,c.sampleRate),samples=buffer.getChannelData(0);
    for(let i=0;i<length;i++) { const t=i/c.sampleRate,phase=t%0.16,envelope=Math.exp(-phase*35)*Math.max(0,1-t/.7); samples[i]=(Math.random()*2-1)*envelope*.3; }
    const source=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain();
    source.buffer=buffer;filter.type='bandpass';filter.frequency.value=1000;filter.Q.value=1;gain.gain.value=.17;
    source.connect(filter).connect(gain).connect(c.destination);source.start();source.onended=()=>{source.disconnect();filter.disconnect();gain.disconnect();};
  }).catch(()=>{});
}
function suspense() {
  if (!soundOn()) return () => {};
  laughterContext ??= new AudioContext();
  const c=laughterContext, notes=[]; let cancelled=false;
  c.resume().then(() => {
    if(cancelled)return;
    // A short original four-note cue, kept below the spoken reveal.
    [196,277.18,233.08,329.63].forEach((frequency,i)=>{
      const osc=c.createOscillator(),gain=c.createGain(),at=c.currentTime+i*.14;
      osc.type='sine';osc.frequency.value=frequency;
      gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(.025,at+.025);
      gain.gain.exponentialRampToValueAtTime(.001,at+.22);
      osc.connect(gain).connect(c.destination);osc.start(at);osc.stop(at+.24);
      notes.push(osc);osc.onended=()=>{osc.disconnect();gain.disconnect();};
    });
  }).catch(()=>{});
  return()=>{cancelled=true;for(const osc of notes)try{osc.stop();}catch{}};
}
function Clock({s}) {
  const seconds=useSeconds(s.endsAt),left=s.paused?Math.ceil((s.remainingMs??0)/1000):seconds;
  return left==null?null:html`<div class="whispers-clock"><b>${left}</b><span>${s.paused?'Paused':'seconds'}</span></div>`;
}
function Reactions({items=[] ,players}) {
  const [now,setNow]=useState(serverNow());
  useEffect(()=>{if(!items.length)return;setNow(serverNow());const id=setInterval(()=>setNow(serverNow()),300);return()=>clearInterval(id);},[items]);
  return html`<div class="whispers-reactions" aria-live="polite">${items.filter(r=>now-r.at<4500).slice(-6).map(r=>html`<span key=${`${r.id}-${r.at}`}><i>${WHISPERS_REACTIONS[r.kind]?.icon ?? '😂'}</i><b>${players.find(p=>p.id===r.id)?.name??'Family'}</b></span>`)}</div>`;
}
function useCrowdPage(items, s, size) {
  const [now, setNow] = useState(serverNow);
  const large = (s.count ?? s.players?.length ?? items.length) > 24 || items.length > 24;
  useEffect(() => {
    if (!large) return;
    setNow(serverNow());
    const timer = setInterval(() => setNow(serverNow()), 500);
    return () => clearInterval(timer);
  }, [large, s.pageStartedAt]);
  return large ? whisperPage(items, now, s.pageStartedAt ?? 0, size)
    : { items, page: 0, pages: 1, first: 1, last: items.length };
}
function PageNote({ page, label = 'Players' }) {
  return page.pages > 1 && html`<span class="whispers-page-note">${label} ${page.first}–${page.last} · Page ${page.page + 1} of ${page.pages} · changes every 8 seconds</span>`;
}
function Progress({view}) {
  const s=view.scene,who=byId(view);
  const page=useCrowdPage(s.progress??[],s,12);
  const done=s.completed??(s.progress??[]).filter(p=>p.done).length;
  return html`<main class="whispers-tv whispers-progress">
    <header class="whispers-top"><div><p class="kicker">Christmas Whispers · ${WHISPERS_MODES[s.mode].title}</p><h1>${STEP[s.phase]??'Pass the story'}</h1></div><${Clock} s=${s}/></header>
    <div class="whispers-work"><section class="whispers-work-intro"><div class="whispers-paper-stack"><span>${s.phase==='draw'?'🎨':s.phase==='guess'?'💭':'✍️'}</span><i>?</i></div><p class="whispers-step">Step ${(s.step??0)+1} of ${s.steps??5}</p><h2>${s.phase==='author'?'A little idea. A lot of Christmas chaos.':s.phase==='draw'?'Great art is optional. Funny art is welcome.':'Trust your eyes. Write what you see.'}</h2><p>Keep your phone private. The surprise comes at the end!</p></section>
    <section class="patch whispers-ready"><div><h2>${done} of ${s.count??s.progress?.length??0} finished</h2><span class="whispers-meter"><i style=${`width:${done/Math.max(1,s.count??s.progress?.length??1)*100}%`}></i></span></div>
      <ul class=${(s.progress?.length??0)>8?'whispers-many':''}>${page.items.map(p=>html`<li key=${p.id} class=${p.done?'is-ready':''}><${Person} p=${who(p.id)}/><span>${p.done?'✓ Ready':!p.connected?'Reconnecting':s.phase==='draw'?'Drawing…':'Thinking…'}</span></li>`)}</ul>
    <${PageNote} page=${page}/></section></div><p class="whispers-footnote">${s.paused?'Timer paused. Take your time.':'The next step starts when everyone finishes.'}</p>
  </main>`;
}
function Reveal({view,sound}) {
  const s=view.scene,who=byId(view),story=s.story,steps=story?.steps??[],step=steps.at(-1),owner=who(story?.owner),complete=!!s.storyComplete;
  useEffect(()=>{
    if(!sound||!step)return;
    let timer; const stopCue=suspense();
    if(step.type==='draw') {drum(0,true);timer=setTimeout(()=>speak(`Let’s see what ${who(step.player).name} drew.`),250);}
    else {
      if(steps.length>1)chuckle();else sfx.reveal();
      speak(`${who(step.player).name} ${steps.length===1?'started with':'thought it was'}… ${step.text||'No words this turn.'}`);
    }
    return()=>{clearTimeout(timer);stopCue();hush();};
  },[view.sceneId,sound]);
  if(!story||!step)return html`<main class="whispers-tv"><h1>Opening the storybook…</h1></main>`;
  return html`<main class=${`whispers-tv whispers-reveal ${complete?'is-complete':''}`}>
    <header class="whispers-top"><div><p class="kicker">Christmas Whispers · Story ${(s.storyIndex??0)+1} of ${s.storyCount??s.count}</p><h1>${owner.name}’s story</h1></div><span class="whispers-bookmark">${steps.length}/${s.steps??5}</span></header>
    <div class="whispers-story-layout"><section class="whispers-timeline"><p>The story so far</p><ol>${steps.map((item,i)=>html`<li key=${item.id??i} class=${i===steps.length-1?'is-current':''}><b>${i+1}</b><div><small>${who(item.player).name}</small>${item.type==='draw'?html`<img src=${whisperArtUrl(item.art, view.roomCode)} alt="A revealed drawing"/>`:html`<p title=${item.text}>${item.text||'No words this turn'}</p>`}</div></li>`)}</ol></section>
      <section class=${`patch whispers-hero-step ${step.type==='draw'?'is-drawing':'is-writing'}`} key=${step.id??steps.length}>
        <div class="whispers-artist"><${Person} p=${who(step.player)}/><span>${step.type==='draw'?'drew this':steps.length===1?'started with':'guessed this'}</span></div>
        ${step.type==='draw'?html`<${AnimatedDrawing} room=${view.roomCode} art=${step.art}/>`:html`<div class="whispers-quote"><span aria-hidden="true">“</span><h2>${step.text||'No words this turn'}</h2><i>${steps.length===1?'And so it begins…':'That’s one way to see it!'}</i></div>`}
        ${step.automatic&&html`<p class="whispers-auto">Time ran out. We kept the story going.</p>`}
      </section>
      ${complete&&html`<section class="whispers-compare"><div><small>Where we started</small><p>${steps[0]?.text}</p></div><span aria-hidden="true">→</span><div><small>Where we ended up</small><p>${steps.at(-1)?.text}</p></div></section>`}
    </div>
    <footer class="whispers-reveal-footer">${complete?html`<${MemoryButton} room=${view.roomCode} story=${story} players=${view.players} date=${s.startedAt??s.date}/>`:html`<p>What happened next? Let’s find out…</p>`}<${Reactions} items=${s.reactions} players=${view.players}/></footer>
  </main>`;
}
function storyArt(entry, room) {
  return entry.art ? whisperArtUrl(entry.art, room) : null;
}
function Voting({view}) {
  const s=view.scene, entries=s.entries??[];
  const page=useCrowdPage(entries,s,8);
  return html`<main class=${`whispers-tv whispers-voting ${entries.length>24?'whispers-vote-paged':entries.length>12?'whispers-vote-many':entries.length>5?'whispers-vote-medium':''}`}>
    <header class="whispers-top"><div><p class="kicker">Christmas Whispers · One family favorite</p><h1>Which story was funniest?</h1></div><div class="whispers-ballot-count" aria-live="polite"><b>${s.voted??0} / ${s.voters??0}</b><span>players ready</span></div><${Clock} s=${s}/></header>
    <p class="whispers-vote-explain">Tap one story on your phone. Each vote adds ${s.votePoints??50} points to its starter.</p>
    <ol class="whispers-story-choices">${page.items.map(entry=>html`<li class="patch whispers-story-choice" key=${entry.id}>
      <b class="whispers-story-number">${entry.number}</b>
      ${entry.art?html`<img src=${storyArt(entry,view.roomCode)} alt=${`Drawing from story ${entry.number}`} />`:html`<span class="whispers-story-no-art" aria-hidden="true">💭</span>`}
      <div><h2>Story ${entry.number}</h2><p title=${entry.original}>${entry.original||'A family story'}</p><small title=${entry.final}>${entry.final||'A surprising finish'}</small></div>
    </li>`)}</ol>
    <p class="whispers-footnote"><${PageNote} page=${page} label="Stories"/> Your vote is private. You can also skip.</p>
  </main>`;
}
function Results({view,sound}) {
  const s=view.scene, who=byId(view), memories=s.memories??[], ranking=s.ranking??[];
  const page=useCrowdPage(ranking,s,10);
  const firstFavorite=memories.findIndex(story=>(s.topStories??[]).includes(story.id));
  const [memory,setMemory]=useState(Math.max(0,firstFavorite));
  const selected=memories[memory]??memories[0];
  const drawing=selected?.steps.find(step=>step.type==='draw'&&step.art&&!step.blank);
  const topCount=s.topStories?.length??0;
  const favorite=selected&&(s.topStories??[]).includes(selected.id);
  useEffect(()=>{if(sound)sfx.reveal();},[sound]);
  return html`<main class=${`whispers-tv whispers-results ${ranking.length>5?'whispers-crowd':''} ${ranking.length>24?'whispers-score-paged':ranking.length>12?'whispers-packed':''}`}>
    <header class="whispers-top"><div><p class="kicker">Christmas Whispers</p><h1>Final scores</h1></div><p class="whispers-results-note">${s.votePoints??50} points per finished turn or vote received</p></header>
    <div class="whispers-results-body">
      <section class="patch whispers-score-panel"><header><h2>This game</h2><p>Points</p></header>
        <ol>${page.items.map(r=>html`<li key=${r.id} class=${r.rank===1?'whispers-rank-first':''}>
          <b class="whispers-rank" aria-label=${`Rank ${r.rank}`}>${r.rank}</b>
          <div class="whispers-player-total"><${Person} p=${who(r.id)}/></div>
          <strong class="whispers-total" aria-label=${`${r.points} points`}>${r.points}</strong>
        </li>`)}</ol>
        <${PageNote} page=${page}/></section>
      <section class="whispers-favorite"><div class="whispers-favorite-heading"><span aria-hidden="true">${favorite?'🏆':'📖'}</span><div><h2>${!s.voteCount||!favorite?'Family memory':topCount>1?`${topCount} stories tied for funniest`:'Funniest story'}</h2><p>${selected?`${who(selected.owner).name}’s story`:'The whole family helped'}</p></div></div>
        ${selected&&html`<div class="patch whispers-favorite-card">
          ${drawing?html`<img src=${storyArt({art:drawing.art},view.roomCode)} alt="A drawing from the selected family story"/>`:html`<span class="whispers-favorite-no-art" aria-hidden="true">💭</span>`}
          <div><small>It started with</small><p>${selected.steps[0]?.text||'A little idea'}</p><small>And became</small><p>${selected.steps.at(-1)?.text||'A Christmas surprise'}</p></div>
        </div>`}
        <p class="whispers-tie-note">${ranking.filter(r=>r.rank===1).length>1?'Matching totals share first place.':s.voteCount?'See your point breakdown on your phone.':'Only finished turns counted this time.'}</p>
      </section>
    </div>
    ${memories.length>0&&html`<footer class="whispers-save-gallery"><label>Keep a family memory <select aria-label="Choose a story to save" value=${memory} onChange=${e=>setMemory(Number(e.target.value))}>${memories.map((story,i)=>html`<option value=${i}>Story ${i+1} · ${who(story.owner).name}${(s.topStories??[]).includes(story.id)?' ★':''}</option>`)}</select></label><${MemoryButton} room=${view.roomCode} key=${selected.id} story=${selected} players=${view.players} date=${s.startedAt??s.date}/></footer>`}
  </main>`;
}
export function WhispersTV({view,sound}) {
 const phase=view.scene.phase;
 if(phase==='reveal')return html`<${Reveal} view=${view} sound=${sound}/>`;
 if(phase==='vote')return html`<${Voting} view=${view}/>`;
 if(phase==='results')return html`<${Results} view=${view} sound=${sound}/>`;
 return html`<${Progress} view=${view}/>`;
}
