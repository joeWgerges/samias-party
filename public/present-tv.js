import { html, useState, useEffect } from '/vendor/preact.js';
import { byId, Person, serverNow, useSeconds, useTVPage } from '/shared.js';
import { REWARDS, REACTIONS, PresentTimer } from '/present-shared.js';

const AWARD_ICONS = ['👑', '🦁', '🧠', '🪨', '🍀'];
const ORNAMENTS = [[150,116,'#E8B23A'],[130,155,'#E74B50'],[186,172,'#E8B23A'],[104,207,'#E8B23A'],[173,224,'#E74B50'],[216,241,'#BBDDE4'],[116,275,'#E74B50'],[136,291,'#BBDDE4'],[198,302,'#E8B23A'],[249,322,'#E74B50'],[95,351,'#BBDDE4'],[119,361,'#E8B23A'],[177,358,'#E74B50'],[228,377,'#E8B23A']];
const BULBS = [[148,98],[168,140],[125,177],[190,199],[103,229],[205,260],[108,282],[147,309],[231,322],[101,347],[184,370],[263,389]];
const GIFT_COLORS = ['#A92941','#E4B744','#3272A1','#8967B8','#C85435'];

function WrappedGift({ x, y, color, index, opened, shaking }) {
  return html`<g class=${`present-box ${shaking ? 'is-shaking' : ''} ${opened ? 'is-opened' : ''}`} style=${`--gift-color:${color};--gift-delay:${index * .12}s`} transform=${`translate(${x} ${y})`}>
    <rect class="gift-shadow" x="-2" y="36" width="64" height="9" rx="5" />
    <rect class="gift-body" x="0" y="3" width="58" height="39" rx="3" />
    <path class="gift-seam" d="M4 11H54M4 34H54" />
    <rect class="gift-ribbon" x="24" y="2" width="10" height="40" />
    <g class="gift-lid"><rect class="gift-top" x="-4" y="-4" width="66" height="13" rx="3" /><rect class="gift-ribbon" x="24" y="-4" width="10" height="13" />
      <path class="gift-bow" d="M29-4C6-4 10-24 23-15L29-4C51-4 48-24 35-15Z" /></g>
  </g>`;
}

function Tree({ s }) {
  const latest = s.phase === 'reveal' ? s.opened?.at(-1) : null;
  const waiting = s.phase === 'countdown';
  return html`<div class=${`present-tree ${latest === 'coal' ? 'has-coal' : ''} ${latest === 'diamond' ? 'has-diamond' : ''}`}>
    <svg viewBox="0 0 360 490" role="img" aria-label="A Christmas tree with glowing lights and five mystery presents">
      <defs>
        <linearGradient id="present-pine" x1="0" x2="1"><stop stop-color="#12392D" /><stop offset=".55" stop-color="#326D48" /><stop offset="1" stop-color="#153A2D" /></linearGradient>
        <radialGradient id="present-glow"><stop stop-color="#F6D47A" stop-opacity=".28" /><stop offset="1" stop-color="#F6D47A" stop-opacity="0" /></radialGradient>
        <pattern id="present-stitches" width="13" height="13" patternUnits="userSpaceOnUse"><path d="m2 2 4 7 4-7" stroke="#B1C790" stroke-opacity=".13" fill="none" stroke-width="2" /></pattern>
      </defs>
      <ellipse cx="174" cy="248" rx="174" ry="234" fill="url(#present-glow)" />
      <ellipse cx="171" cy="444" rx="163" ry="24" fill="#0C241E" opacity=".5" />
      <path d="M153 379H187V449H153Z" fill="#694A35" /><path d="M157 383H168V444H157Z" fill="#9A7048" />
      <path d="m170 62-58 110h26l-54 82h31l-61 85h35l-60 70q139 24 282 0l-59-70h34l-61-85h30l-53-82h25Z" fill="url(#present-pine)" stroke="#527749" stroke-width="2" />
      <path d="m170 62-58 110h26l-54 82h31l-61 85h35l-60 70q139 24 282 0l-59-70h34l-61-85h30l-53-82h25Z" fill="url(#present-stitches)" />
      <path d="m113 169q56 17 114 3M85 253q86 23 169 0M54 340q116 27 231-1" fill="none" stroke="#0D3025" stroke-width="6" stroke-linecap="round" />
      <path d="M159 101Q220 138 143 157Q96 181 198 213Q244 229 149 251Q59 280 203 317Q277 347 82 383" fill="none" stroke="#D8AF57" stroke-width="3" stroke-dasharray="2 5" stroke-linecap="round" />
      ${ORNAMENTS.map(([cx,cy,fill],i) => html`<g><path d=${`M${cx} ${cy-12}v6`} stroke="#D2B873" stroke-width="2" /><circle cx=${cx} cy=${cy} r=${i%3===0 ? 8 : 6} fill=${fill} /><circle cx=${cx-2} cy=${cy-2} r="2" fill="#FFF8E9" opacity=".6" /></g>`)}
      ${BULBS.map(([cx,cy],i)=>html`<circle class="present-bulb" style=${`--bulb-delay:${i*.22}s`} cx=${cx} cy=${cy} r="3.5" fill=${i%3===0 ? '#FFD871' : i%3===1 ? '#F7EBD0' : '#F58D82'} />`)}
      <path class="present-tree-star" d="m170 29 8 18 20 2-15 13 4 20-17-10-18 10 5-20-15-13 20-2Z" fill="#F3CB65" stroke="#FFF0BB" stroke-width="2" />
      ${[0,1,2,3,4].map((i)=>html`<${WrappedGift} key=${i} x=${24+i*62} y=${i%2===0 ? 436 : 415} index=${i} color=${GIFT_COLORS[i]} opened=${i < (s.opened?.length ?? 0)} shaking=${waiting && i === (s.opened?.length ?? 0)} />`)}
    </svg>
    ${latest === 'diamond' && html`<div class="present-sparkles" aria-hidden="true">${Array.from({length:12},(_,i)=>html`<i style=${`--spark-x:${8+(i*23)%84}%;--spark-y:${10+(i*17)%78}%;--spark-delay:${i*.1}s`}>✦</i>`)}</div>`}
    ${latest === 'coal' && html`<div class="present-smoke" aria-hidden="true">${[0,1,2,3,4].map(i=>html`<i style=${`--smoke-delay:${i*.24}s;--smoke-x:${i*14-28}px`}></i>`)}</div>`}
  </div>`;
}

function Players({ view }) {
  const s = view.scene;
  const who = byId(view);
  const crowded = s.rows.length > 10;
  const page = useTVPage(view, s.rows, 10);
  const large = s.rows.length > 24;
  return html`<section class=${`present-players ${crowded ? 'present-many' : ''}`}>
    <header><h2>The family${large ? ` · ${page.page + 1}/${page.pages}` : ''}</h2><span>Safe <b class="present-safe-key">●</b> · At risk <b class="present-risk-key">●</b></span></header>
    <ul class="present-roster">${(large ? page.items : s.rows).map(row => html`<li key=${row.id} class=${`present-player is-${row.status}`}>
      <${Person} p=${who(row.id)} /><span class="present-player-score"><b>${row.status === 'active' ? s.amount : row.bank}</b><small>${row.status === 'active' ? 'at risk' : row.status === 'coal' ? 'coal' : 'safe'}</small></span>
      ${s.phase === 'countdown' && html`<i class=${`present-decision ${(s.keepers ?? []).includes(row.id) ? 'kept' : 'risked'}`}>${(s.keepers ?? []).includes(row.id) ? 'KEEP' : (s.riskers ?? []).includes(row.id) ? 'RISK' : 'SAFE'}</i>`}
    </li>`)}</ul>
  </section>`;
}

function Reactions({ view }) {
  const who = byId(view);
  const [now, setNow] = useState(serverNow());
  useEffect(() => {
    if (!view.scene.reactions?.length) return;
    setNow(serverNow());
    const timer = setInterval(() => setNow(serverNow()), 500);
    return () => clearInterval(timer);
  }, [view.scene.reactions]);
  return html`<div class="present-reactions" aria-live="polite">${(view.scene.reactions ?? []).filter(r=>now-r.at<4500).slice(-5).map(({id,kind,at})=>html`<span class="present-reaction" key=${`${id}-${kind}-${at}`}><span>${REACTIONS[kind]?.icon ?? '🎁'}</span><b>${who(id).name}</b><small>${REACTIONS[kind]?.label ?? ''}</small></span>`)}</div>`;
}

function RoundEnd({ view }) {
  const s=view.scene;
  const who=byId(view);
  const ranked=[...s.rows].sort((a,b)=>b.bank-a.bank);
  const best=ranked[0]?.bank ?? 0;
  const page = useTVPage(view, ranked);
  const large = ranked.length > 24;
  return html`<main class=${`present-tv present-round-end ${s.rows.length>12?'present-many':''} ${s.rows.length>24?'present-large':''}`}>
    <header class="present-heading"><div><p class="kicker">One More Present · Round ${s.round} of ${s.rounds}</p><h1>${best ? 'Safe and sound!' : 'Coal for Christmas!'}</h1><p>${best ? `The biggest bag holds ${best} points.` : 'Fresh presents are waiting for the next round.'}</p></div><span class="present-round-icon" aria-hidden="true">${best?'🎁':'🪨'}</span></header>
    <section class="patch present-round-patch"><h2>Points secured this round${large ? ` · players ${page.start + 1}–${page.start + page.items.length} of ${ranked.length} · ${page.page + 1}/${page.pages}` : ''}</h2><ol class="present-round-scores">${(large ? page.items : ranked).map(row=>html`<li key=${row.id} class=${row.bank===best && best ? 'round-winner':''}><${Person} p=${who(row.id)} /><span>${row.status==='coal'?'Coal':row.bank===best && best?'Biggest bag':'Kept safe'}</span><b>+${row.bank}</b></li>`)}</ol></section>
    <footer class="present-round-footer"><p class="present-footnote">Your secured points stay safe for the whole party.</p><${Reactions} view=${view} /></footer>
  </main>`;
}

function Results({ view }) {
  const s=view.scene, who=byId(view), awards=s.awards ?? [];
  const page = useTVPage(view, s.ranking ?? []);
  const large = s.ranking.length > 24;
  return html`<main class=${`present-tv present-results ${(s.ranking?.length ?? 0)>12?'present-many':''} ${large ? 'present-large' : ''}`}>
    <header class="present-heading"><div><p class="kicker">One More Present · Final scores</p><h1>Christmas Risk Takers</h1></div><span class="present-round-icon" aria-hidden="true">🏆</span></header>
    <section class="patch present-final-patch"><header><h2>Every bag counted${large ? ` · ${page.page + 1}/${page.pages}` : ''}</h2><p>The symbols show your awards.</p></header>
      <ol class="present-final-scores">${(large ? page.items : s.ranking ?? []).map(row=>html`<li key=${row.id}><${Person} p=${who(row.id)} /><span class="present-medals">${awards.map((award,i)=>award.ids.includes(row.id)?html`<span title=${award.title} aria-label=${award.title}>${AWARD_ICONS[i]}</span>`:null)}</span><b>${row.points}</b></li>`)}</ol>
    </section>
    <ul class="present-awards">${awards.map((award,i)=>html`<li key=${award.title}><span aria-hidden="true">${AWARD_ICONS[i]}</span><div><h2>${award.title}</h2><p>${award.ids.length === 0 ? 'No winner this time' : award.ids.length === s.ranking.length ? 'Shared by the whole family' : award.ids.length > 2 ? `Shared by ${award.ids.length} players` : award.ids.map(id=>who(id).name).join(' & ')}</p><small>${award.value}${i===1?(award.value===1?' risk':' risks'):i===3?(award.value===1?' coal surprise':' coal surprises'):' points'}</small></div></li>`)}</ul>
  </main>`;
}

export function PresentTV({ view }) {
  const s=view.scene;
  const seconds=useSeconds(s.phase==='countdown'?s.endsAt:null);
  if(s.phase==='results') return html`<${Results} view=${view} />`;
  if(s.phase==='roundEnd') return html`<${RoundEnd} view=${view} />`;
  const latest=s.phase==='reveal'?s.opened?.at(-1):null;
  const reward=latest?REWARDS[latest]:null;
  const active=s.rows.filter(r=>r.status==='active').length;
  const left=s.remaining ?? 5;
  return html`<main class=${`present-tv present-phase-${s.phase} ${s.rows.length>12?'present-many':''} ${s.rows.length>24?'present-large':''} ${latest==='coal'?'present-coal':''} ${latest==='diamond'?'present-double':''}`}>
    <header class="present-topline"><div><p class="kicker">One More Present</p><p>Round ${s.round} of ${s.rounds}${s.paused && " · Paused"}</p></div><div class="present-odds"><span>${latest==='coal'?'🪨':'⚠'}</span><p><b>${latest==='coal'?'Coal found':left===1?'All safe!':`1 in ${left}`}</b>${latest==='coal'?'Unbanked points lost':left===1?'Only coal left':`chance of coal · ${Math.round(100 / left)}%`}</p></div><${PresentTimer} s=${s} /></header>
    <div class="present-body"><section class="present-scene"><div class="present-scene-glow"></div><${Tree} s=${s} />
      ${s.phase==='countdown'&&html`<div class="present-countdown" aria-live="polite"><p>${s.paused?'Take a breath…':'One more present…'}</p><b>${s.paused ? Math.ceil((s.remainingMs??0)/1000) : seconds??3}</b><span>${s.riskers?.length ?? 0} brave ${s.riskers?.length===1?'player':'players'}</span></div>`}
      ${reward&&html`<div class=${`present-reward is-${latest}`} key=${`${s.round}-${s.opened.length}`} aria-live="polite"><span>${reward.icon}</span><h1>${reward.label}</h1><b>${latest==='coal'?'Unbanked points lost':latest==='diamond'?'DOUBLE POINTS!':`${reward.gain} points`}</b></div>`}
      <div class="present-unopened"><span>${left} ${left === 1 ? 'present' : 'presents'} remaining</span><div>${(s.opened ?? []).map((type,i)=>html`<span title=${REWARDS[type]?.label} key=${i}>${REWARDS[type]?.icon}</span>`)}</div></div>
    </section>
    <section class="present-family"><div class="present-pot"><p>${latest==='coal'?'The risk is over':left===1?'Automatically banked':'In play per person'}</p><strong>${s.amount}<small>points</small></strong><span>${s.phase==='choose'?`${s.decided} of ${active} players have decided`:s.phase==='countdown'?'Decisions revealed. Here we go!':latest==='coal'?'Secured points are still safe.':'A little Christmas luck!'}</span></div>
      <${Players} view=${view} />
    </section></div>
    <footer class="present-bottom"><div class="present-prizes">${Object.entries(REWARDS).map(([key,r])=>html`<span class=${(s.opened ?? []).includes(key)?'prize-opened':''}><i>${r.icon}</i><b>${key==='coal'?'Lose bag':r.gain}</b></span>`)}</div><${Reactions} view=${view} /></footer>
  </main>`;
}
