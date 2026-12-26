import { html, useEffect, useState } from '/vendor/preact.js';
import { Person, byId, serverNow } from '/shared.js';
import { HIDE_SPOTS } from '/picture-hide-data.js';

function Elf({ className = '' }) {
  return html`<svg class=${`pg-hide-elf ${className}`} viewBox="0 0 90 125" aria-hidden="true"><path fill="#295c42" d="M18 65 Q45 50 72 65 L79 109H11Z"/><path fill="#e9b33a" d="M13 93H77V101H13Z"/><path fill="#8e2030" d="M26 104L24 118H5Q2 109 26 104M64 104L66 118H85Q88 109 64 104"/><ellipse cx="45" cy="47" rx="25" ry="26" fill="#d5a176"/><path fill="#e8b23a" d="M18 43Q14 5 61 3L69 38Z"/><path fill="#1e4b3b" d="M15 34H74L71 44H18Z"/><circle cx="61" cy="6" r="6" fill="#f7ecd6"/><circle cx="36" cy="50" r="3" fill="#2a1518"/><circle cx="54" cy="50" r="3" fill="#2a1518"/><path d="M37 61Q45 67 53 61" fill="none" stroke="#8e2030" stroke-width="3" stroke-linecap="round"/></svg>`;
}

function Kimo({ sleeping = false, className = '' }) {
  return html`<svg class=${`pg-hide-kimo ${className}`} viewBox="0 0 180 170" role="img" aria-label=${sleeping ? 'Kimo waits while everyone hides' : 'Kimo the husky is sniffing'}><path fill="#46505a" stroke="#29343e" stroke-width="4" d="M36 88L23 14L74 43Q90 35 108 43L157 14L146 96Z"/><path fill="#d59ca1" d="M38 31L44 65L62 47ZM143 31L119 48L139 64Z"/><ellipse fill="#f7f1df" cx="90" cy="99" rx="66" ry="60"/><path fill="#46505a" d="M30 74Q54 41 80 46L90 92L103 46Q135 46 150 77L125 113L90 96L55 113Z"/><path fill="#fff" d="M41 88Q58 64 78 90L72 111ZM103 90Q122 65 139 88L108 110Z"/>${sleeping ? html`<path d="M52 93Q61 101 70 93M109 93Q118 101 128 93" fill="none" stroke="#26313a" stroke-width="5" stroke-linecap="round"/>` : html`<ellipse cx="62" cy="93" rx="8" ry="10" fill="#83bad1"/><ellipse cx="119" cy="93" rx="8" ry="10" fill="#83bad1"/><circle cx="63" cy="94" r="4" fill="#26313a"/><circle cx="118" cy="94" r="4" fill="#26313a"/>`}<ellipse cx="90" cy="126" rx="29" ry="23" fill="#fffdf5"/><path fill="#26313a" d="M77 119Q90 111 103 119Q102 131 90 133Q78 131 77 119"/><path d="M90 132V140M75 140Q82 147 90 140Q99 147 106 140" fill="none" stroke="#26313a" stroke-width="3" stroke-linecap="round"/><path fill="#8e2030" d="M51 148Q90 168 130 148L127 161Q90 179 54 161Z"/><circle cx="90" cy="160" r="7" fill="#e8b23a"/></svg>`;
}

function SpotArt({ spot }) {
  const common = { viewBox: '0 0 180 150', class: 'pg-hide-spot-art', 'aria-hidden': 'true' };
  if (spot === 0) return html`<svg ...${common}><ellipse cx="90" cy="135" rx="65" ry="9" fill="#193c2c" opacity=".15"/><rect x="81" y="111" width="18" height="25" rx="3" fill="#8b593e"/><path fill="#1e4b3b" d="M90 11L125 61H109L141 99H119L156 130H24L60 99H40L72 61H55Z"/><path d="M62 65Q86 82 119 72M49 103Q84 117 135 108" fill="none" stroke="#e8b23a" stroke-width="5"/><circle cx="80" cy="50" r="6" fill="#bd3347"/><circle cx="110" cy="94" r="6" fill="#bd3347"/><circle cx="65" cy="119" r="6" fill="#d9e8e5"/><path fill="#e8b23a" d="M90 0L95 11L108 13L98 21L101 34L90 27L79 34L82 21L72 13L85 11Z"/></svg>`;
  if (spot === 1) return html`<svg ...${common}><ellipse cx="90" cy="136" rx="65" ry="8" fill="#782034" opacity=".15"/><path fill="#a52b3c" d="M37 58H143V134H37Z"/><path fill="#c44953" d="M31 46H149V69H31Z"/><path fill="#e8b23a" d="M80 47H100V134H80Z"/><path fill="none" stroke="#e8b23a" stroke-width="10" d="M90 45Q39 50 55 24Q70 5 90 45Q110 5 125 24Q141 50 90 45Z"/><path fill="none" stroke="#fff4d8" stroke-width="2" opacity=".65" d="M40 77H70M40 88H70M110 109H136M110 119H136"/></svg>`;
  if (spot === 2) return html`<svg ...${common}><ellipse cx="90" cy="136" rx="81" ry="8" fill="#283b48" opacity=".15"/><rect x="21" y="34" width="138" height="83" rx="23" fill="#7195a4"/><rect x="34" y="40" width="53" height="57" rx="15" fill="#83a8b5"/><rect x="93" y="40" width="53" height="57" rx="15" fill="#83a8b5"/><rect x="11" y="80" width="158" height="47" rx="15" fill="#517987"/><rect x="10" y="71" width="25" height="53" rx="11" fill="#608b99"/><rect x="145" y="71" width="25" height="53" rx="11" fill="#608b99"/><path d="M32 126V138M148 126V138" stroke="#694e42" stroke-width="9" stroke-linecap="round"/><path fill="#e8b23a" d="M51 60L74 64L69 88L46 83Z"/><path fill="#f7ecd6" d="M115 60L139 65L134 88L110 83Z"/></svg>`;
  return html`<svg ...${common}><ellipse cx="90" cy="136" rx="67" ry="8" fill="#83552f" opacity=".15"/><path d="M46 69Q41 15 90 15Q139 15 134 69" fill="none" stroke="#986735" stroke-width="10"/><path fill="#c69a5e" d="M23 66H157L144 135H36Z"/><path fill="none" stroke="#986735" stroke-width="4" d="M31 83H150M33 99H147M36 116H144M49 70L56 134M73 70L76 135M100 70L100 135M127 70L122 135"/><path fill="#f7ecd6" d="M26 65Q28 44 48 52Q51 26 70 45Q87 26 98 47Q121 36 133 58Q148 48 156 66Z"/><path fill="#bd3347" d="M99 48Q103 30 116 38L126 53L122 69L104 64Z"/><path d="M22 69H158" stroke="#986735" stroke-width="9" stroke-linecap="round"/></svg>`;
}

function Room({ s, children, demo = false }) {
  return html`<div class=${`pg-hide-room ${demo ? 'pg-hide-demo-room' : ''}`}>
    <div class="pg-hide-window" aria-hidden="true"><span>☾</span><i></i><i></i><i></i></div>
    <div class="pg-hide-garland" aria-hidden="true">✦ · ✦ · ✦ · ✦ · ✦ · ✦</div>
    <div class="pg-hide-spots">${HIDE_SPOTS.map((spot, index) => {
      const elves = s?.skipped ? [] : s?.hidden?.filter((p) => p.spot === index) ?? [];
      const searched = s?.phase === 'roundEnd' && !s.skipped && s.sniff === index;
      return html`<div class=${`pg-hide-place ${searched ? 'pg-hide-found' : ''}`} data-hide-spot=${index}>
        <${SpotArt} spot=${index}/>
        ${searched ? html`<${Kimo} className="pg-hide-searcher"/><span class="pg-hide-paws" aria-hidden="true">🐾</span>` : ''}
        ${elves.length > 0 ? html`<div class=${`pg-hide-elves ${searched ? 'pg-hide-caught' : 'pg-hide-safe'}`}><${Elf}/><b>${elves.length}</b><span>${searched ? '🐾' : '⭐'}</span></div>` : ''}
        ${demo && index === 0 ? html`<${Elf} className="pg-hide-demo-elf"/>` : ''}
        ${demo && index === 1 ? html`<${Kimo} className="pg-hide-demo-dog"/>` : ''}
      </div>`;
    })}</div>
    ${children}
  </div>`;
}

function ChoiceGrid({ s, send }) {
  const choosing = s.role === 'hider' && s.phase === 'hide' && s.ownHide === null || s.role === 'seeker' && s.phase === 'seek';
  return html`<div class="pg-hide-choice-grid">${HIDE_SPOTS.map((spot, index) => html`<button
    class=${`pg-hide-choice ${s.ownHide === index ? 'pg-hide-selected' : ''}`}
    data-hide-choice=${index} type="button" aria-label=${`${s.role === 'seeker' ? 'Send Kimo to the' : 'Hide behind the'} ${spot.label.toLowerCase()}`}
    aria-pressed=${s.ownHide === index} disabled=${!choosing || s.paused}
    onClick=${() => send({ choice: index })}><${SpotArt} spot=${index}/><span class="pg-hide-choice-glyph" aria-hidden="true">${s.ownHide === index ? '✓' : s.role === 'seeker' ? '🐾' : '🧝'}</span>
  </button>`)}</div>`;
}

export function HideTV({ view }) {
  const s = view.scene;
  const seeker = byId(view)(s.seekerId);
  const result = s.phase === 'roundEnd';
  const pages = result && s.hidden.length > 23 ? Math.ceil(s.hidden.length / 12) : 1;
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const sync = () => {
      const remaining = s.paused ? s.remainingMs : Math.max(0, (s.endsAt ?? serverNow()) - serverNow());
      const elapsed = Math.max(0, (s.durationMs ?? 6_000) - (remaining ?? 0));
      setOffset(pages > 1 ? Math.min(pages - 1, Math.floor(elapsed / ((s.durationMs ?? 6_000) / pages))) : 0);
    };
    sync();
    if (pages <= 1 || s.paused) return;
    const timer = setInterval(sync, 200);
    return () => clearInterval(timer);
  }, [view.sceneId, pages, s.paused, s.endsAt, s.remainingMs, s.durationMs]);
  const page = Math.min(pages - 1, offset);
  const hidden = result && pages > 1 ? s.hidden.slice(page * 12, page * 12 + 12) : s.hidden;
  return html`<div class="pg-hide-tv" data-hide-phase=${s.phase}>
    <div class="pg-hide-turn"><span class="pg-hide-role-icon" aria-hidden="true">${result ? s.skipped ? '⏭️' : '🐾' : s.phase === 'hide' ? '🙈' : '🐾'}</span>${seeker ? html`<${Person} p=${seeker}/>` : ''}<span class="pg-hide-turn-cue" aria-hidden="true">${result ? s.skipped ? '➜ 🧝' : `🐾 ${s.hidden.filter((entry) => entry.caught).length}` : s.phase === 'hide' ? '🧝 → ❔' : '🐶 → ❔'}</span>
      ${!result ? html`<span class="pg-hide-ready" aria-label=${`${s.hiddenCount} elves hidden`}>🧝 ${s.hiddenCount} / ${s.hiderCount}</span>` : ''}
    </div>
    <${Room} s=${s}>${!result ? html`<div class="pg-hide-center"><${Kimo} sleeping=${s.phase === 'hide'}/><span class="pg-hide-thought" aria-hidden="true">${s.phase === 'hide' ? '🙈' : '❔'}</span></div>` : ''}<//>
    ${result ? html`<div class="pg-hide-results" data-hide-results>${s.skipped ? html`<span>⏭️ 🧝 🐶</span>` : hidden.map(({ id, caught }) => {
      const player = byId(view)(id);
      return player ? html`<div class=${caught ? 'pg-hide-result-caught' : 'pg-hide-result-safe'}><${Person} p=${player}/><b>${caught ? '🐾' : '+100 ⭐'}</b></div>` : '';
    })}${!s.skipped && seeker ? html`<div class="pg-hide-result-seeker"><${Person} p=${seeker}/><b aria-label=${`${s.hidden.filter((entry) => entry.caught).length} elves found, 50 points per elf, 150 maximum`}>+${s.gains?.[s.seekerId] ?? 0}</b></div>` : ''}</div>` : ''}
    ${result && !s.skipped && pages > 1 ? html`<div class="pg-hide-pages" aria-label=${`Page ${page + 1} of ${pages}`} data-hide-page=${page + 1}>${Array.from({ length: pages }, (_, i) => html`<i key=${i} class=${page === i ? 'pg-hide-page-current' : ''}/>` )}</div>` : ''}
  </div>`;
}

export function HidePhone({ view, send }) {
  const s = view.scene;
  const result = s.phase === 'roundEnd';
  const isSeeker = s.role === 'seeker';
  const waiting = isSeeker && s.phase === 'hide' || !isSeeker && (s.phase === 'seek' || s.ownHide !== null);
  if (result) {
    const points = s.gains?.[view.me?.id] ?? 0;
    const mine = s.hidden.find((entry) => entry.id === view.me?.id);
    return html`<div class="pg-hide-phone pg-hide-phone-result" data-hide-phase=${s.phase}>
      <div class="pg-hide-result-art">${isSeeker ? html`<${Kimo}/>` : html`<${Elf}/>`}<span>${s.skipped ? '⏭️' : points ? '⭐' : mine?.caught ? '🐾' : '⏳'}</span></div>
      <strong class="pg-hide-earned" data-hide-earned>+${points}</strong>
      ${!s.skipped && isSeeker && Number.isInteger(s.sniff) ? html`<div class="pg-hide-phone-reveal"><${SpotArt} spot=${s.sniff}/></div>` : ''}
      ${!s.skipped && mine ? html`<div class="pg-hide-phone-reveal"><${SpotArt} spot=${mine.spot}/><span>${mine.caught ? '🐾' : '✓'}</span></div>` : ''}
    </div>`;
  }
  return html`<div class="pg-hide-phone" data-hide-phase=${s.phase}>
    <div class="pg-hide-phone-role" aria-label=${isSeeker ? 'You are the seeker' : 'You are hiding'}>${isSeeker ? html`<${Kimo} sleeping=${s.phase === 'hide'}/>` : html`<${Elf}/>`}<span aria-hidden="true">${isSeeker ? s.phase === 'hide' ? '🙈' : '➜ 🐾' : s.ownHide !== null ? '✓ 🔒' : s.phase === 'seek' ? '⏳ 🐾' : '➜ ❔'}</span></div>
    ${isSeeker && s.phase === 'hide' ? html`<div class="pg-hide-phone-wait" aria-label="Wait for everyone to hide"><span>🧝 ${s.hiddenCount} / ${s.hiderCount}</span><div class="pg-hide-wait-dots"><i></i><i></i><i></i></div></div>` : html`<${ChoiceGrid} s=${s} send=${send}/>`}
    ${waiting && !isSeeker ? html`<div class="pg-hide-phone-wait" aria-label="Your hiding place is locked"><span aria-hidden="true">${s.ownHide !== null ? '🔒 🐶' : '⏳ 🐶'}</span><div class="pg-hide-wait-dots"><i></i><i></i><i></i></div></div>` : ''}
  </div>`;
}

export function HideDemo() {
  return html`<div class="pg-hide-demo" role="img" aria-label="Hide an elf behind a picture, then the seeker sends Kimo to look behind one picture"><${Room} demo=${true}/><div class="pg-hide-demo-cues" aria-hidden="true"><span>🧝 ➜ 🎄</span><span>🐶 ➜ 🎁</span><span>🧝 ⭐</span></div></div>`;
}
