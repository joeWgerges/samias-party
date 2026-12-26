import { html, useEffect, useState } from '/vendor/preact.js';
import { byId, Person, Knit, useSeconds, serverNow } from '/shared.js';
import { speak, hush, sfx, drum, soundOn } from '/sound.js';
import { WHISPERS_MODES, WHISPERS_AWARDS, WHISPERS_REACTIONS } from '/whispers-rules.js';
import { AnimatedDrawing, MemoryButton, whisperArtUrl } from '/whispers-memory.js';

const ICONS = WHISPERS_AWARDS.map(a => a.icon);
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
function Progress({view}) {
  const s=view.scene,who=byId(view);
  const done=s.completed??(s.progress??[]).filter(p=>p.done).length;
  return html`<main class="whispers-tv whispers-progress">
    <header class="whispers-top"><div><p class="kicker">Christmas Whispers · ${WHISPERS_MODES[s.mode].title}</p><h1>${STEP[s.phase]??'Pass the story'}</h1></div><${Clock} s=${s}/></header>
    <div class="whispers-work"><section class="whispers-work-intro"><div class="whispers-paper-stack"><span>${s.phase==='draw'?'🎨':s.phase==='guess'?'💭':'✍️'}</span><i>?</i></div><p class="whispers-step">Step ${(s.step??0)+1} of ${s.steps??5}</p><h2>${s.phase==='author'?'A little idea. A lot of Christmas chaos.':s.phase==='draw'?'Great art is optional. Funny art is welcome.':'Trust your eyes. Write what you see.'}</h2><p>Keep your phone private. The surprise comes at the end!</p></section>
    <section class="patch whispers-ready"><div><h2>${done} of ${s.count??s.progress?.length??0} finished</h2><span class="whispers-meter"><i style=${`width:${done/Math.max(1,s.count??s.progress?.length??1)*100}%`}></i></span></div>
      <ul class=${(s.progress?.length??0)>8?'whispers-many':''}>${(s.progress??[]).map(p=>html`<li key=${p.id} class=${p.done?'is-ready':''}><${Person} p=${who(p.id)}/><span>${p.done?'✓ Ready':!p.connected?'Reconnecting':s.phase==='draw'?'Drawing…':'Thinking…'}</span></li>`)}</ul>
    </section></div><p class="whispers-footnote">${s.paused?'Timer paused. Take your time.':'The next step starts when everyone finishes.'}</p>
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
function Voting({view}) {
 const s=view.scene;
 return html`<main class="whispers-tv whispers-voting"><header class="whispers-top"><div><p class="kicker">Christmas Whispers · Family awards</p><h1>Cast your secret votes</h1></div><${Clock} s=${s}/></header><p class="whispers-vote-explain">Choose your favorites on your phone. Your votes stay private.</p><div class="whispers-ballots">${(s.categories??[]).map((a,i)=>html`<section class="patch" key=${a.key}><span>${ICONS[i]}</span><h2>${a.title}</h2><p>+${a.points} points</p></section>`)}</div><div class="whispers-vote-progress"><strong>${s.voted??0} / ${s.voters??s.count??0}</strong><p>family ballots received</p></div><p class="whispers-footnote">Kind votes, big laughs, zero spelling penalties.</p></main>`;
}
function Results({view,sound}) {
 const s=view.scene,who=byId(view),[memory,setMemory]=useState(0);
 useEffect(()=>{if(sound)sfx.reveal();},[sound]);
 return html`<main class=${`whispers-tv whispers-results ${(s.ranking?.length??0)>8?'whispers-crowd':''}`}><header class="whispers-top"><div><p class="kicker">Christmas Whispers · The family has spoken</p><h1>A night to remember</h1></div><span class="whispers-results-icon">🏆</span></header>
 <div class="whispers-results-body"><section class="patch whispers-score-panel"><h2>Everyone helped tell the story</h2><ol>${(s.ranking??[]).map(r=>html`<li key=${r.id}><${Person} p=${who(r.id)}/><span class="whispers-medals">${(s.awards??[]).map((a,i)=>a.ids.includes(r.id)?html`<i title=${a.title}>${ICONS[i]}</i>`:null)}</span><b>+${r.points}</b></li>`)}</ol></section>
 <ul class="whispers-awards">${(s.awards??[]).map((a,i)=>html`<li key=${a.key}><span>${ICONS[i]}</span><div><h2>${a.title}</h2><p>${!a.ids.length?'No votes this time':a.ids.length>3?`Shared by ${a.ids.length} players`:a.ids.map(id=>who(id).name).join(' & ')}</p><small>+${a.points} points</small></div></li>`)}</ul></div>
 ${(s.memories?.length??0)>0&&html`<footer class="whispers-save-gallery"><label>Save a family memory <select value=${memory} onChange=${e=>setMemory(Number(e.target.value))}>${s.memories.map((story,i)=>html`<option value=${i}>${who(story.owner).name}’s story</option>`)}</select></label><${MemoryButton} room=${view.roomCode} key=${memory} story=${s.memories[memory]??s.memories[0]} players=${view.players} date=${s.startedAt??s.date}/></footer>`}</main>`;
}
export function WhispersTV({view,sound}) {
 const phase=view.scene.phase;
 if(phase==='reveal')return html`<${Reveal} view=${view} sound=${sound}/>`;
 if(phase==='vote')return html`<${Voting} view=${view}/>`;
 if(phase==='results')return html`<${Results} view=${view} sound=${sound}/>`;
 return html`<${Progress} view=${view}/>`;
}
