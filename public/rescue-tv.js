import { html, useEffect, useRef, useState } from '/vendor/preact.js';
import { byId, Person, serverNow, useSeconds, useTVPage } from '/shared.js';
import { sfx, speak, hush } from '/sound.js';

const clamp = (v, min, max) => Math.max(min, Math.min(max, Number(v) || 0));
const STARS = Array.from({ length: 43 }, (_, i) => [12 + (i * 127) % 775, 12 + (i * 71) % 290, i % 4 === 0 ? 2 : 1]);

function Reindeer({ x, y, delay = 0 }) {
  return html`<g transform=${`translate(${x} ${y})`}><g class="rescue-deer" style=${`--deer-delay:${delay}s`}>
    <path d="M-56 5q-17-9-22 3q11 0 19 9" fill="#8B583B" />
    <ellipse cx="-22" cy="16" rx="38" ry="20" fill="#A86E43" /><path d="M-40 5q16-9 36 0" stroke="#C99D69" stroke-width="6" fill="none" />
    <path d="M0 10q4-18 0-34l10-1q12 18 13 36" fill="#A86E43" />
    <path d="M3-21q8-19 28-12l21 10-1 9-30 2-15 9" fill="#BA8252" />
    <path d="M13-30-2-45q-3 16 11 22M21-32l8-17q8 13-1 20" fill="#B47A49" />
    <path d="M11-35 5-57m0 9-13-7m13 0 6-14M29-38l9-22m-6 14 15-7m-9-4-3-12" stroke="#DFC89A" stroke-width="4" stroke-linecap="round" fill="none" />
    <circle cx="35" cy="-24" r="2.3" fill="#221B1A" /><circle cx="52" cy="-17" r="5" fill="#EC5C58" />
    <path d="M-47 27-62 49-78 50m43-18-8 27-19 4M0 27l20 17 16-5M-10 32l7 28 20 3" stroke="#A86E43" stroke-width="9" stroke-linecap="round" fill="none" />
    <path d="m-78 50 10 0m6 13 10-2m24-22 9-3m-18 27 10 1" stroke="#452F28" stroke-width="6" stroke-linecap="round" fill="none" />
    <path d="M-16-3-7 36M-40 1l42 22" stroke="#C92C45" stroke-width="6" fill="none" /><circle cx="-9" cy="17" r="5" fill="#F2CF72" />
  </g></g>`;
}

function Flight({ health, successful = false }) {
  const altitude = clamp(health, 0, 100);
  return html`<div class=${`rescue-flight ${altitude < 30 ? 'rescue-danger' : ''} ${successful ? 'rescue-saved' : ''}`}>
    <svg class="rescue-sky" viewBox="0 0 800 470" role="img" aria-label="Santa and his reindeer fly over a snowy village">
      <defs>
        <linearGradient id="rescue-night" x2="0" y2="1"><stop stop-color="#0B1839"/><stop offset="1" stop-color="#294E67"/></linearGradient>
        <linearGradient id="rescue-sleigh-red" x2="1" y2="1"><stop stop-color="#DF4556"/><stop offset="1" stop-color="#7D1933"/></linearGradient>
        <radialGradient id="rescue-moon"><stop stop-color="#FFF7DA"/><stop offset=".8" stop-color="#E9D9AB"/><stop offset="1" stop-color="#E9D9AB00"/></radialGradient>
      </defs>
      <rect width="800" height="470" rx="24" fill="url(#rescue-night)"/>
      ${STARS.map(([x,y,r], i) => html`<circle cx=${x} cy=${y} r=${r} fill="#FFECC0" class="rescue-star" style=${`--twinkle-delay:${i * .15}s`}/>`)}
      <circle cx="670" cy="77" r="47" fill="url(#rescue-moon)"/><circle cx="662" cy="76" r="29" fill="#E9DDBB"/><circle cx="651" cy="66" r="6" fill="#C3B990" opacity=".5"/><circle cx="672" cy="86" r="9" fill="#C3B990" opacity=".3"/>
      <path d="M0 342 74 269l57 47 85-104 71 86 61-65 113 109 84-79 85 65 80-93 90 105v130H0Z" fill="#35556A"/>
      <path d="m155 284 61-72 71 86-45-20-28-32-17 30-23-6Z m476 25 79-74 90 105-66-44-24-30-28 27Z" fill="#CFDEE2" opacity=".7"/>
      <g class="rescue-village">
        <path d="M0 393q102-31 211-8t207-7 220 3 162-8v97H0Z" fill="#8EAFBC"/>
        ${[24,130,245,410,559,697].map((x,i)=>html`<g transform=${`translate(${x} ${354 + i%2*19})`}><rect x="0" y="0" width="64" height="65" rx="3" fill=${['#7F3447','#B07E55','#416D67'][i%3]}/><path d="m-7 0 39-31L72 0Z" fill="#E4EBE2"/><rect x="11" y="13" width="14" height="17" fill="#FFD47B"/><rect x="40" y="13" width="14" height="17" fill="#FFD47B"/><rect x="27" y="39" width="15" height="26" fill="#3D3940"/></g>`)}
        <path d="M0 439q150-33 310-7t262-6 228-7v51H0Z" fill="#DDE9E6"/>
      </g>
      <g class="rescue-sleigh-position" style=${`--flight-y:${155 - altitude * 1.4}px;--flight-tilt:${altitude < 30 ? '8deg' : '-4deg'}`}>
        <g class="rescue-sleigh-bob">
          <g class="rescue-trail" fill="#FFE49B">${[0,1,2,3,4].map((n)=>html`<circle cx=${79-n*22} cy=${175+n%2*8} r=${4-n*.5} style=${`--spark-delay:${n*.12}s`}/>` )}</g>
          <path d="M246 164q110 24 232-7M251 157q100-29 230-6" stroke="#E4B876" stroke-width="2" fill="none"/>
          <${Reindeer} x=${525} y=${142} delay=${0}/><${Reindeer} x=${650} y=${118} delay=${.2}/>
          <g transform="translate(100 112)">
            <path d="M36 35q-28-63 27-52 25-36 55 5 56-9 55 51" fill="#A47A43" stroke="#D4B477" stroke-width="3"/>
            <g transform="rotate(-10 54 33)"><rect x="12" y="0" width="44" height="43" rx="3" fill="#2C8472"/><path d="M32 0v43M12 13h44" stroke="#F6D26A" stroke-width="7"/></g>
            <g transform="rotate(12 108 25)"><rect x="89" y="-16" width="38" height="48" rx="3" fill="#705B9D"/><path d="M108-16v48M89 0h38" stroke="#EDCF87" stroke-width="6"/></g>
            <path d="M139 17q-4-38 26-38 27 0 25 37l-9 30h-39Z" fill="#D62D43"/><circle cx="164" cy="-38" r="21" fill="#F3C39A"/>
            <path d="M144-42q6 34 21 33 23-1 20-35l-8 14-12-7-11 8Z" fill="#FFF5E3"/>
            <path d="M144-49q11-33 30-25l23 18-27-7-4 17Z" fill="#D82F48"/><path d="m142-47 43 0" stroke="#FFF5E3" stroke-width="10" stroke-linecap="round"/><circle cx="197" cy="-56" r="7" fill="#FFF5E3"/>
            <circle cx="159" cy="-41" r="2" fill="#4B2C2B"/><circle cx="172" cy="-41" r="2" fill="#4B2C2B"/>
            <path d="M177 13q23 6 25-10" fill="none" stroke="#D62D43" stroke-width="13" stroke-linecap="round"/><circle cx="203" cy="3" r="7" fill="#FFF5E3"/>
            <path d="M6 38q72 35 159 3l34-28q9 50-22 69H43Q13 79 6 38Z" fill="url(#rescue-sleigh-red)" stroke="#F1C56F" stroke-width="4"/>
            <path d="M43 51h98" stroke="#EF8F7D" stroke-width="2"/><path d="M57 84v13m83-13v13M20 98h178q28 0 31-21" fill="none" stroke="#F0CA76" stroke-width="6" stroke-linecap="round"/>
            <path d="m73 60 8-12 7 12 14 2-10 9 3 13-14-7-12 7 3-13-10-9Z" fill="#F4CB70"/>
          </g>
        </g>
      </g>
      <g class="rescue-snow" fill="#FFFDF0" opacity=".65">${Array.from({length:18},(_,i)=>html`<circle cx=${(i*79)%800} cy=${(i*43)%470} r=${i%3+1} style=${`--snow-delay:${i*.2}s`}/>` )}</g>
    </svg>
  </div>`;
}

function Timer({ s }) {
  const seconds = useSeconds(s.endsAt);
  const left = s.paused ? Math.ceil((s.remainingMs ?? 0)/1000) : seconds;
  return left == null ? null : html`<span class=${`timer ${left < 10 ? 'low' : ''}`} role="timer">${left}</span>`;
}

function StatusEvents({ s, who }) {
  const [now, setNow] = useState(serverNow());
  useEffect(() => {
    if (!s.events?.length) return;
    const timer = setInterval(() => setNow(serverNow()), 300);
    setNow(serverNow());
    return () => clearInterval(timer);
  }, [s.revision]);
  const event = [...(s.events ?? [])].reverse().find((item) => now - item.at < 4000);
  return html`<p class=${`rescue-live-event ${event?.kind === 'repair' ? 'repair-success' : ''}`} aria-live="polite">${event ? event.kind === 'repair' ? `✓ ${who(event.id).name} made a repair!` : 'A repair timed out. Keep helping each other!' : 'Every repair helps keep Santa in the sky.'}</p>`;
}

function Results({ view }) {
  const s = view.scene;
  const who = byId(view);
  const page = useTVPage(view, s.ranking ?? [], 12);
  const large = s.ranking.length > 24;
  return html`<main class=${`rescue-tv rescue-results ${(s.ranking?.length ?? 0) > 12 ? 'rescue-crowd' : ''} ${large ? 'rescue-large' : ''}`}>
    <header class="rescue-header"><div><p class="kicker">Save Santa! · Family mission report</p><h1>${s.win ? 'Christmas is saved!' : 'One more rescue?'}</h1></div><span class="rescue-result-icon" aria-hidden="true">${s.win ? '🏆' : '🛷'}</span></header>
    <div class="rescue-results-body"><section class="rescue-results-picture"><${Flight} health=${s.win ? 100 : 20} successful=${s.win}/><div class="rescue-result-message"><h2>${s.win ? 'Family Rescue Team' : 'A team worth cheering for'}</h2><p>${s.win ? 'The reindeer are ready. The route is set. Christmas delivery is back on!' : 'The sleigh needs a little more teamwork. Try again together!'}</p></div></section>
      <section class="patch rescue-results-panel"><h2>Every helper counts${large ? ` · ${page.page + 1}/${page.pages}` : ''}</h2><ol class="rescue-scoreboard">${(large ? page.items : s.ranking ?? []).map(row => html`<li key=${row.id}><${Person} p=${who(row.id)}/><small>${row.repairs} repairs</small><b>+${row.points}</b></li>`)}</ol><p>Teamwork earns points for everyone.</p></section>
    </div>
    <ul class="rescue-mission-report">${(s.missions ?? []).map(m=>html`<li key=${m.round}><span aria-hidden="true">${m.success ? '✓' : '↻'}</span><div><b>${m.title}</b><p>${m.completed} of ${m.goal} repairs</p></div></li>`)}</ul>
  </main>`;
}

// All control labels and requests remain on the phones.
export function RescueTV({ view, sound }) {
  const s = view.scene;
  const who = byId(view);
  const page = useTVPage(view, s.pods ?? [], 4);
  const large = (s.roster?.length ?? 0) > 24;
  const previous = useRef({});
  const health = clamp(s.health ?? 100, 0, 100);
  const missionEnd = s.phase === 'missionEnd';
  const report = (s.missions ?? []).find(m => m.round === s.round);
  const title = ['Reindeer engine', 'Star compass', 'Gift delivery'][(s.round ?? 1)-1];
  useEffect(() => {
    if (!sound) return;
    if (s.phase === 'results') {
      if (s.win) { sfx.reveal(); speak('You saved Santa! Christmas is back on!'); }
      else { sfx.sting(); speak('The sleigh needs another try. Ready for a rematch?'); }
    } else if (s.phase === 'mission' && previous.current.round !== s.round) {
      sfx.go(); speak(`Mission ${s.round}. ${title}. Read your instructions and help your team!`);
    } else if (s.phase === 'missionEnd') {
      if (report?.success) { sfx.reveal(); speak('Mission complete! Great teamwork!'); }
      else sfx.sting();
    }
    previous.current = { phase: s.phase, round: s.round };
    return hush;
  }, [sound, s.phase, s.round]);
  const previousRevision = useRef(s.revision);
  useEffect(() => {
    if (sound && s.revision !== previousRevision.current && s.events?.at(-1)?.kind === 'repair') sfx.ding(1);
    previousRevision.current = s.revision;
  }, [s.revision, sound]);
  if (s.phase === 'results') return html`<${Results} view=${view}/>`;
  return html`<main class=${`rescue-tv rescue-${s.phase} ${health < 30 ? 'rescue-low' : ''} ${(s.roster?.length ?? 0) > 12 ? 'rescue-crowd' : ''} ${large ? 'rescue-large' : ''}`}>
    <header class="rescue-header"><div><p class="kicker">Save Santa! · Mission ${s.round ?? 1} of ${s.rounds ?? 3}${s.paused ? ' · Paused' : ''}</p><h1>${missionEnd ? report?.success ? 'Mission complete!' : 'Keep the sleigh flying!' : title}</h1></div>${!missionEnd && html`<${Timer} s=${s}/>`}</header>
    <section class="rescue-content"><div class="rescue-scene"><${Flight} health=${health} successful=${missionEnd && report?.success}/><div class="rescue-health"><div><span>Sleigh power</span><b>${health}%</b></div><progress value=${health} max="100" aria-label="Sleigh power"/><p>${missionEnd ? report?.success ? 'Every repair made a difference.' : 'Your family can try again together.' : s.paused ? 'Rescue paused. Take a breath together.' : health < 30 ? 'Santa is losing altitude! Keep talking!' : 'Read it. Shout it. Work together.'}</p></div></div>
      <aside class="rescue-missions"><div class="rescue-goal"><h2>Your rescue crew${large ? ` · ${page.page + 1}/${page.pages}` : ''}</h2><b>${s.completed ?? 0} / ${s.goal ?? 0}</b><p>repairs this mission</p></div><div class="rescue-pods">${(large ? page.items : s.pods ?? []).map((pod,i) => html`<section class="rescue-pod" key=${pod.id ?? i}><header><b>${pod.name ?? `Crew ${i+1}`}</b><span>${pod.completed ?? 0} / ${pod.goal ?? 0}</span></header><progress value=${pod.completed ?? 0} max=${pod.goal || 1} aria-label=${`${pod.name ?? 'Crew'} mission progress`}/><div>${(pod.ids ?? []).map(id=>html`<${Person} p=${who(id)} key=${id}/>` )}</div></section>` )}</div>
      <${StatusEvents} s=${s} who=${who}/></aside>
    </section>
    <footer class="rescue-footer"><span>${missionEnd ? 'Everyone wins together.' : 'Find your request on your phone. Ask a teammate to help.'}</span><b>${missionEnd ? report?.success ? '+100 points for everyone' : 'Try again together' : 'One family. One flying sleigh.'}</b></footer>
  </main>`;
}
