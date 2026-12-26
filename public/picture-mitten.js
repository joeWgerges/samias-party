import { html, useEffect, useState } from '/vendor/preact.js';
import { MITTEN_PATCHES } from '/picture-mitten-data.js';

const label = id => MITTEN_PATCHES.find(patch => patch.id === id)?.label ?? 'Patch';

function Patch({ id, x, y, width, height }) {
  const mark = {
    star: html`<path d="m32 5 8 17 19 3-14 14 3 19-16-9-17 9 4-19L5 25l19-3Z" fill="#dca32d"/>`,
    moon: html`<path d="M44 7a25 25 0 1 0 13 39A25 25 0 0 1 44 7Z" fill="#365f86"/>`,
    tree: html`<path d="M32 5 15 26h9L10 43h15v14h14V43h15L40 26h9Z" fill="#226356"/>`,
    bell: html`<path d="M17 29c0-11 5-18 15-18s15 7 15 18v10l7 9H10l7-9Z" fill="#dca32d"/><path d="M27 54h10M32 7V4" fill="none"/>`,
    heart: html`<path d="M32 55 10 34C-7 12 20-2 32 17 44-2 71 12 54 34Z" fill="#a23249"/>`,
    snowflake: html`<g stroke="#365f86" stroke-width="5" fill="none"><path d="M32 5v54M9 18l46 28M9 46l46-28M25 10l7 7 7-7M25 54l7-7 7 7M10 26l10-2-2-10M46 50l-2-10 10-2M10 38l10 2-2 10M46 14l-2 10 10 2"/></g>`,
    fish: html`<path d="M8 32q17-26 35-8l13-10v36L43 40Q25 58 8 32Z" fill="#365f86"/><circle cx="21" cy="29" r="3" fill="#f9f0da" stroke="none"/>`,
  }[id];
  return html`<svg class="pg-mitten-patch" x=${x} y=${y} width=${width} height=${height} viewBox="0 0 64 64" aria-hidden="true"><g stroke="#35242b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${mark}</g></svg>`;
}

function Mitten({ item, highlight = false, dim = false, index = 0 }) {
  return html`<div class=${`pg-mitten-piece ${highlight ? 'pg-mitten-lone' : ''} ${dim ? 'pg-mitten-paired' : ''}`} style=${`--pg-mitten-tilt:${item.tilt ?? 0}deg;--pg-mitten-delay:${Math.min(index, 8) * 55}ms`} data-patch=${item.patch} data-lonely=${highlight ? 'true' : null}>
    <svg viewBox="0 0 136 160" role="img" aria-label=${`${label(item.patch)} mitten${highlight ? ', no matching twin' : ''}`}>
      <g transform=${item.flip ? 'translate(136 0) scale(-1 1)' : ''}>
        <path d="M35 128 11 89Q-1 67 11 60q11-7 25 15V37Q36 5 75 5q41 0 41 34v54q0 23-19 37Z" fill=${item.tone || '#9b3044'} stroke="#f8e9c7" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M43 38q0-24 30-25m29 19q8 17 5 37M17 69l17 25" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="3" stroke-linecap="round"/>
        <path d="M42 54v49m10-68v22m55 21v22M18 77l12 18" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="2" stroke-dasharray="3 4"/>
        <rect x="32" y="120" width="72" height="30" rx="8" fill="#f6e5bb" stroke="#654434" stroke-width="2.3"/>
        <path d="M41 126v18m9-18v18m9-18v18m9-18v18m9-18v18m9-18v18m9-18v18" stroke=${item.tone || '#9b3044'} stroke-width="2.4" stroke-linecap="round"/>
      </g>
      <circle cx=${item.flip ? 61 : 75} cy="78" r="28" fill="#fff4d8" stroke="#f0c266" stroke-width="2.3" stroke-dasharray="3 3"/>
      <${Patch} id=${item.patch} x=${item.flip ? 38 : 52} y=${55} width=${46} height=${46}/>
      ${highlight ? html`<g fill="#f7cb58" stroke="#38282e" stroke-width="1.5"><path d="m15 17 3 7 8 1-6 6 1 8-6-4-7 4 2-8-6-6 8-1Z"/><path d="m118 97 2 5 6 1-4 4 1 6-5-3-5 3 1-6-4-4 6-1Z"/></g>` : ''}
    </svg>
  </div>`;
}

function Basket() {
  return html`<svg class="pg-mitten-basket" viewBox="0 0 240 86" aria-hidden="true"><ellipse cx="120" cy="78" rx="112" ry="6" fill="#122c2a" opacity=".17"/><path d="M66 21q0-30 54-30t54 30" fill="none" stroke="#8d5b39" stroke-width="8"/><path d="m24 20 17 52q4 8 15 8h128q11 0 15-8l17-52Z" fill="#b58654" stroke="#684731" stroke-width="3"/><path d="M40 31h159M43 43h153M47 55h145M52 67h134M61 26l10 47m17-47 5 47m27-47v47m27-47-5 47m27-47-10 47m29-47-14 47" fill="none" stroke="#ead1a2" stroke-width="3"/><rect x="19" y="13" width="202" height="15" rx="7" fill="#d7b17e" stroke="#684731" stroke-width="3"/><rect x="94" y="41" width="52" height="21" rx="7" fill="#faf0d5"/><path d="m109 52 6 5 13-12" fill="none" stroke="#815432" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function Board({ mittens = [], odd, demo = false }) {
  const columns = mittens.length > 5 ? Math.ceil(mittens.length / 2) : mittens.length;
  return html`<div class=${`pg-mitten-board ${demo ? 'pg-mitten-demo-board' : ''}`} style=${`--pg-mitten-columns:${columns};--pg-mitten-rows:${mittens.length > 5 ? 2 : 1}`}>
    <div class="pg-mitten-garland" aria-hidden="true">✦ · ✦ · ✦ · ✦ · ✦ · ✦</div>
    <div class="pg-mitten-rack" data-mitten-count=${mittens.length}>
      ${mittens.map((item, index) => html`<${Mitten} key=${item.key || index} item=${item} index=${index} highlight=${odd === item.patch} dim=${!!odd && odd !== item.patch}/>`)}
    </div>
    <div class="pg-mitten-floor"><span aria-hidden="true">${odd ? '✨' : '🧺'}</span><${Basket}/><span aria-hidden="true">${odd ? '✨' : '🧶'}</span></div>
  </div>`;
}

function Answer({ scene, viewer }) {
  const outcome = scene.outcomes?.find(item => item.id === viewer);
  return html`<div class="pg-mitten-answer" role="status" aria-live="polite" data-mitten-result=${outcome?.correct ? 'correct' : 'shown'}>
    <span class="pg-mitten-answer-mark" aria-hidden="true">${outcome?.correct ? '⭐' : '🧤'}</span>
    <${Patch} id=${scene.odd}/>
    ${outcome ? html`<strong>${outcome.points ? '+100' : '↻'}</strong>` : ''}
  </div>`;
}

export function MittenTV({ view }) {
  const s = view.scene;
  return html`<div class="pg-mitten-tv" data-game="mitten" data-phase=${s.phase}>
    <${Board} mittens=${s.mittens} odd=${s.phase === 'roundEnd' ? s.odd : null}/>
    <div class="pg-mitten-tv-foot">
      ${s.phase === 'roundEnd' ? html`<${Answer} scene=${s}/>` : html`<span class="pg-mitten-search-mark" aria-label="Find the patch without a matching twin">🧤 <span>?</span> 🧤</span>`}
      <div class="pg-mitten-progress" aria-label=${`${s.answered ?? 0} of ${s.roster?.length ?? 0} answers received`}><span aria-hidden="true">✓</span> ${s.answered ?? 0}<span aria-hidden="true"> / </span>${s.roster?.length ?? 0}</div>
    </div>
  </div>`;
}

export function MittenPhone({ view, send }) {
  const s = view.scene;
  const done = s.phase === 'roundEnd';
  return html`<div class="pg-mitten-phone" data-game="mitten" data-phase=${s.phase}>
    <div class="pg-mitten-phone-board"><${Board} mittens=${s.mittens} odd=${done ? s.odd : null}/></div>
    ${done ? html`<${Answer} scene=${s} viewer=${view.me?.id}/>` : html`<div class="pg-mitten-phone-cue" aria-hidden="true">${s.submitted ? '✓' : '👇'}</div>`}
    <div class=${`pg-mitten-choices ${s.choices?.length === 5 ? 'pg-mitten-five' : ''}`} role="group" aria-label="Choose the patch with no matching twin">
      ${(s.choices ?? []).map(id => html`<button key=${id} class=${`pg-mitten-choice ${s.picked === id ? 'pg-mitten-picked' : ''} ${done && s.odd === id ? 'pg-mitten-correct' : ''} ${done && s.picked === id && s.odd !== id ? 'pg-mitten-missed' : ''}`} aria-label=${`Choose ${label(id).toLowerCase()} patch`} aria-pressed=${s.picked === id} disabled=${done || s.submitted || s.paused} data-choice=${id} onClick=${() => send({ choice: id })}>
        <${Patch} id=${id}/><span class="pg-mitten-choice-state" aria-hidden="true">${done && s.odd === id ? '★' : s.picked === id ? '✓' : ''}</span>
      </button>`)}
    </div>
  </div>`;
}

const demoItems = [
  { key: 'demo-1', patch: 'star', tone: '#9b3044', tilt: -7, flip: false },
  { key: 'demo-2', patch: 'moon', tone: '#355b83', tilt: 5, flip: true },
  { key: 'demo-3', patch: 'star', tone: '#256b61', tilt: -3, flip: true },
];

export function MittenDemo({ phone = false }) {
  const [picked, setPicked] = useState(null);
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    // The sample can always be played by tapping. Reduced motion keeps it still.
    if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => { setPicked(null); setCycle(value => value + 1); }, 8000);
    return () => clearInterval(timer);
  }, []);
  return html`<div class=${`pg-mitten-demo ${phone ? 'pg-mitten-demo-phone' : ''}`} data-demo="mitten" data-cycle=${cycle}>
    <div class="pg-mitten-demo-art"><${Board} mittens=${demoItems} odd=${picked ? 'moon' : null} demo=${true}/></div>
    <div class="pg-mitten-demo-buttons"><span aria-hidden="true">${picked ? picked === 'moon' ? '⭐' : '↻' : '👇'}</span>${['star', 'moon'].map(id => html`<button class=${`pg-mitten-choice ${picked && id === 'moon' ? 'pg-mitten-correct' : ''} ${picked === 'star' && id === 'star' ? 'pg-mitten-missed' : ''}`} aria-label=${`Try ${label(id).toLowerCase()} patch`} onClick=${() => setPicked(id)}><${Patch} id=${id}/></button>`)}${picked ? html`<button class="pg-mitten-demo-reset" aria-label="Try the mitten example again" onClick=${() => setPicked(null)}>↻</button>` : ''}</div>
  </div>`;
}
