import { html, useEffect, useState } from '/vendor/preact.js';
import { SNACK_BY_ID } from '/picture-snack-data.js';

function Husky({ sleepy = false }) {
  return html`<svg class="pg-snack-kimo" viewBox="0 0 170 170" aria-hidden="true">
    <path d="M34 79 21 19Q20 9 31 16L66 42M104 42 139 16Q151 8 148 24L136 82" fill="#344452" stroke="#183343" stroke-width="5" stroke-linejoin="round"/>
    <path d="m33 29 11 48 18-28M136 29l-10 48-18-28" fill="#d9a8a1"/>
    <path d="M23 92Q17 44 66 40L85 48l19-8q49 4 43 52 16 24-7 43-17 23-55 23t-55-23Q7 116 23 92" fill="#657a88" stroke="#183343" stroke-width="5"/>
    <path d="M85 50q-11 38-41 31-20 1-17 27 3 35 58 45 55-10 58-45 3-26-17-27-30 7-41-31" fill="#fff9e9"/>
    <path d="m85 85-11 20H61l24 26 24-26H96Z" fill="#fff9e9"/>
    ${sleepy
      ? html`<path d="m43 100 19 3m46 0 19-3" fill="none" stroke="#183343" stroke-width="6" stroke-linecap="round"/>`
      : html`<ellipse cx="52" cy="100" rx="6" ry="8" fill="#183343"/><ellipse cx="118" cy="100" rx="6" ry="8" fill="#183343"/><circle cx="54" cy="98" r="2" fill="white"/><circle cx="120" cy="98" r="2" fill="white"/>`}
    <path d="M74 118q11-7 22 0l-11 9Z" fill="#183343"/>
    <path d="M85 126v8m-12-2q12 13 24 0" fill="none" stroke="#183343" stroke-width="4" stroke-linecap="round"/>
    <path d="M77 139q8 17 16 0" fill="#e57e89"/>
    <path d="M35 119h-13m113 0h13M35 126l-11 3m111-3 11 3" fill="none" stroke="#657a88" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
}

function Food({ id, stolen = false }) {
  const food = SNACK_BY_ID[id];
  if (!food) return null;
  return html`<span class=${`pg-snack-food ${stolen ? 'pg-snack-stolen' : ''}`} data-snack-food=${id} role="img" aria-label=${stolen ? `${food.name}, Kimo's snack` : food.name}>
    <span aria-hidden="true">${food.icon}</span>${stolen && html`<b aria-hidden="true">🐾</b>`}
  </span>`;
}

function Tray({ foods = [], missing = [], demo = false }) {
  return html`<div class=${`pg-snack-tray ${demo ? 'pg-snack-mini-tray' : ''}`} role="group" aria-label="Snack tray" data-snack-tray>
    <div class="pg-snack-foods">${foods.map((id) => html`<${Food} key=${id} id=${id} stolen=${missing.includes(id)} />`)}</div>
    <span class="pg-snack-tray-handle pg-snack-tray-handle-left" aria-hidden="true"></span><span class="pg-snack-tray-handle pg-snack-tray-handle-right" aria-hidden="true"></span>
  </div>`;
}

function MissingSlots({ count, picks = [], reveal = false, missing = [] }) {
  return html`<div class="pg-snack-slots" aria-label=${`${count} missing ${count === 1 ? 'snack' : 'snacks'}`}>
    ${Array.from({ length: count }, (_, i) => html`<span key=${i} class=${`pg-snack-slot ${picks[i] ? 'pg-snack-slot-filled' : ''} ${reveal && picks[i] ? missing.includes(picks[i]) ? 'pg-snack-slot-right' : 'pg-snack-slot-wrong' : ''}`}>
      <span aria-hidden="true">${SNACK_BY_ID[picks[i]]?.icon ?? '?'}</span>
      ${reveal && picks[i] && html`<b aria-label=${missing.includes(picks[i]) ? 'Correct' : 'Try again'}>${missing.includes(picks[i]) ? '✓' : '×'}</b>`}
    </span>`)}
  </div>`;
}

function Kitchen({ s, children, phone = false }) {
  return html`<div class=${`pg-snack pg-snack-${phone ? 'phone' : 'tv'} pg-snack-phase-${s.phase}`} data-snack-phase=${s.phase}>
    <div class="pg-snack-window" aria-hidden="true"><span>☾</span><i>✦</i><i>✧</i><i>✦</i></div>
    <div class="pg-snack-scene-content">${children}</div>
    <div class="pg-snack-pup" aria-hidden="true"><span class="pg-snack-sniff">🐾</span><${Husky} sleepy=${s.phase === 'study'} /></div>
  </div>`;
}

function Study({ s, phone = false }) {
  return html`<div class="pg-snack-study">
    <div class="pg-snack-remember" aria-label="Remember the snacks"><span aria-hidden="true">👀</span><span class="pg-snack-memory-dots" aria-hidden="true">● ● ●</span></div>
    <${Tray} foods=${s.tray} demo=${phone} />
    <div class="pg-snack-story" aria-hidden="true"><span>👀</span><b>→</b><span>🌙</span><b>→</b><span>❔</span></div>
  </div>`;
}

function Blackout() {
  return html`<div class="pg-snack-blackout" role="status" aria-label="The lights are out. Kimo is sneaking a snack.">
    <span class="pg-snack-moon" aria-hidden="true">🌙</span>
    <span class="pg-snack-tracks" aria-hidden="true">🐾　🐾　🐾</span>
    <div class="pg-snack-sneaking" aria-hidden="true"><${Husky} /></div>
  </div>`;
}

function RoundStars({ view }) {
  const s = view.scene;
  if ((s.roster?.length ?? 0) > 24) {
    const correct = s.roster.filter(id => (s.right?.[id] ?? 0) === s.missingCount).length;
    return html`<div class="pg-snack-crowd" data-snack-awards data-snack-crowd aria-label=${`${correct} of ${s.roster.length} players found every missing snack`}>
      <span aria-hidden="true">${'⭐'.repeat(s.missingCount)}</span><strong>${correct}<small> / ${s.roster.length}</small></strong>
      <p><span aria-hidden="true">📱</span> Your points are on your phone</p>
    </div>`;
  }
  return html`<div class=${`pg-snack-stars ${(s.roster?.length ?? 0) > 8 ? 'pg-snack-stars-many' : ''}`} data-snack-awards>
    ${(s.roster ?? []).map((id) => {
      const player = view.players?.find((p) => p.id === id);
      if (!player) return null;
      const stars = s.right?.[id] ?? 0;
      return html`<div class="pg-snack-person-stars" key=${id}><span>${player.name}</span><b aria-label=${`${stars} correct, ${s.gains?.[id] ?? 0} points`}>${stars ? '⭐'.repeat(stars) : '·'}<small>+${s.gains?.[id] ?? 0}</small></b></div>`;
    })}
  </div>`;
}

export function SnackTV({ view }) {
  const s = view.scene;
  return html`<${Kitchen} s=${s}>
    ${s.phase === 'study' && html`<${Study} s=${s} />`}
    ${s.phase === 'blackout' && html`<${Blackout} />`}
    ${s.phase === 'guess' && html`<div class="pg-snack-guess-table">
      <div class="pg-snack-guess-heading"><span aria-hidden="true">🐾</span><${MissingSlots} count=${s.missingCount} /><span aria-hidden="true">📱</span></div>
      <${Tray} foods=${s.tray} />
      <div class="pg-snack-ready" aria-label=${`${s.answered ?? 0} of ${s.total ?? 0} players have chosen`}><span aria-hidden="true">✓</span> ${s.answered ?? 0} / ${s.total ?? 0}</div>
    </div>`}
    ${s.phase === 'roundEnd' && html`<div class="pg-snack-reveal-table">
      <div class="pg-snack-found" aria-label="Kimo took these snacks"><span aria-hidden="true">🐾</span>${(s.missing ?? []).map((id) => html`<${Food} key=${id} id=${id} />`)}<span aria-hidden="true">⭐</span></div>
      <${Tray} foods=${s.tray} missing=${s.missing ?? []} />
      <${RoundStars} view=${view} />
    </div>`}
  </${Kitchen}>`;
}

export function SnackPhone({ view, send }) {
  const s = view.scene;
  const picks = s.picked ?? [];
  const locked = picks.length >= s.missingCount;
  const [submitted, setSubmitted] = useState(null);
  const pending = submitted !== null && !picks.includes(submitted);
  useEffect(() => { setSubmitted(null); }, [view.sceneId]);
  return html`<${Kitchen} s=${s} phone=${true}>
    ${s.phase === 'study' && html`<${Study} s=${s} phone=${true} />`}
    ${s.phase === 'blackout' && html`<${Blackout} />`}
    ${s.phase === 'guess' && html`<div class="pg-snack-choice-panel">
      <div class="pg-snack-phone-cue" aria-hidden="true">🐾 <span>→</span> 👇</div>
      <${MissingSlots} count=${s.missingCount} picks=${picks} />
      <div class=${`pg-snack-choices ${s.options?.length > 4 ? 'pg-snack-six-choices' : ''}`} role="group" aria-label="Choose what Kimo took">
        ${(s.options ?? []).map((id) => html`<button key=${id} type="button" class=${`pg-snack-choice ${picks.includes(id) ? 'pg-snack-picked' : ''}`} aria-label=${`Choose ${SNACK_BY_ID[id]?.name ?? id}`} aria-pressed=${picks.includes(id)} data-snack-choice=${id}
          disabled=${locked || picks.includes(id) || pending || s.paused}
          onClick=${() => { setSubmitted(id); send({ choice: id }); }}>
          <${Food} id=${id} />${picks.includes(id) && html`<b class="pg-snack-choice-check" aria-hidden="true">✓</b>`}
        </button>`)}
      </div>
      ${locked && html`<div class="pg-snack-locked" role="status" aria-label="Your guesses are saved"><span aria-hidden="true">✓</span><span aria-hidden="true">🔒</span></div>`}
    </div>`}
    ${s.phase === 'roundEnd' && html`<div class="pg-snack-person-reveal">
      <div class="pg-snack-found" aria-label="Kimo took these snacks"><span aria-hidden="true">🐾</span>${(s.missing ?? []).map((id) => html`<${Food} key=${id} id=${id} />`)}</div>
      <${MissingSlots} count=${s.missingCount} picks=${picks} reveal=${true} missing=${s.missing ?? []} />
      <div class="pg-snack-my-stars" data-snack-my-points=${s.gains?.[view.me?.id] ?? 0} role="status" aria-label=${`${s.right?.[view.me?.id] ?? 0} correct snacks, ${s.gains?.[view.me?.id] ?? 0} points`}>
        <span aria-hidden="true">${(s.right?.[view.me?.id] ?? 0) ? '⭐'.repeat(s.right[view.me.id]) : '🐶'}</span><b>+${s.gains?.[view.me?.id] ?? 0}</b>
      </div>
    </div>`}
  </${Kitchen}>`;
}

export function SnackDemo() {
  const [step, setStep] = useState('study');
  const [choice, setChoice] = useState(null);
  useEffect(() => {
    if (step !== 'blackout') return;
    const timer = setTimeout(() => setStep('guess'), 1000);
    return () => clearTimeout(timer);
  }, [step]);
  const foods = step === 'guess' ? ['cookie', 'strawberry', 'banana'] : ['cookie', 'cheese', 'strawberry', 'banana'];
  return html`<div class=${`pg-snack-demo pg-snack-demo-${step}`} data-snack-demo=${step}>
    ${step === 'blackout'
      ? html`<div class="pg-snack-demo-dark" aria-label="Kimo sneaks a snack"><span aria-hidden="true">🌙　🐾</span><${Husky} /></div>`
      : html`<${Tray} foods=${foods} missing=${step === 'reveal' ? ['cheese'] : []} demo=${true} />`}
    <div class="pg-snack-demo-controls">
      ${step === 'study' && html`<span class="pg-snack-demo-eyes" aria-hidden="true">👀 →</span><button type="button" aria-label="Practice, turn out the lights" onClick=${() => setStep('blackout')}>🌙</button>`}
      ${step === 'blackout' && html`<span aria-hidden="true">🐾　🐾</span>`}
      ${step === 'guess' && ['cheese', 'carrot', 'pizza'].map((id) => html`<button type="button" key=${id} aria-label=${`Practice, choose ${SNACK_BY_ID[id].name}`} onClick=${() => { setChoice(id); setStep('reveal'); }}>${SNACK_BY_ID[id].icon}</button>`)}
      ${step === 'reveal' && html`<span class="pg-snack-demo-grade" role="status" aria-label=${choice === 'cheese' ? 'Correct, Kimo took the cheese' : 'Kimo took the cheese'}>${choice === 'cheese' ? '⭐' : '🐾'} 🧀</span><button type="button" aria-label="Practice again" onClick=${() => { setChoice(null); setStep('study'); }}>↻</button>`}
    </div>
  </div>`;
}
