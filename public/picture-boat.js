import { html, useState, useEffect } from '/vendor/preact.js';
import { BOAT_ART, BOAT_ANIMALS } from '/picture-boat-data.js';
import { ui } from '/i18n-core.js';

function Dots({ weight }) {
  return html`<span class="pg-boat-dots" role="img" aria-label=${`${weight} weight ${weight === 1 ? 'dot' : 'dots'}`}>${Array.from({ length: weight }, (_, i) => html`<i key=${i}></i>`)}</span>`;
}

function Animal({ animal, className = '' }) {
  const item = BOAT_ANIMALS[animal] || BOAT_ANIMALS.goose;
  return html`<span class=${`pg-boat-animal ${className}`} role="img" aria-label=${item.label}>${item.icon}</span>`;
}

function BoatArt({ rows = [], pending = false, balanced = false, id = 'scene' }) {
  const left = rows.filter(row => row.side === 'left');
  const right = rows.filter(row => row.side === 'right');
  const delta = right.reduce((sum, row) => sum + row.weight, 0) - left.reduce((sum, row) => sum + row.weight, 0);
  const angle = pending ? 0 : Math.max(-13, Math.min(13, delta * 2.8));
  // Large crowds travel as counted animal groups. Keep the real weights above:
  // a group represents every passenger, without stacking them out of the SVG.
  const grouped = rows.length > 24;
  const passengers = (side, list) => (grouped ? Object.keys(BOAT_ANIMALS).map(animal => ({
    animal, weight: BOAT_ANIMALS[animal].weight, count: list.filter(row => row.animal === animal).length,
  })).filter(row => row.count) : list).map((row, i, visible) => {
    const columns = Math.min(4, visible.length);
    const size = visible.length <= 4 ? 54 : visible.length <= 12 ? 42 : 34;
    const col = i % columns, tier = Math.floor(i / columns);
    const x = (side === 'left' ? 278 : 482) - (columns - 1) * size * .44 + col * size * .88;
    const y = 235 - tier * size * 1.05;
    const info = BOAT_ANIMALS[row.animal];
    const circles = Array.from({ length: row.weight }, (_, n) => `<circle cx="${x - ((row.weight - 1) * 3) + n * 6}" cy="${y + 3}" r="2" fill="#183f3c"/>`).join('');
    const count = grouped ? `<rect x="${x - 23}" y="${y - 88}" width="46" height="25" rx="12" fill="#fff5d6"/><text x="${x}" y="${y - 69}" fill="#183f3c" text-anchor="middle" font-size="19" font-weight="700">×${row.count}</text>` : '';
    return `<g class="pg-boat-passenger" data-passenger-count="${row.count ?? 1}"><text x="${x}" y="${y}" font-size="${size + (row.weight - 1) * 4}" fill="#183f3c" text-anchor="middle" style="font-family:Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji,sans-serif">${info.icon}</text>${circles}${count}</g>`;
  }).join('');
  const art = BOAT_ART.replaceAll('nile-sky', `pg-boat-sky-${id}`).replaceAll('nile-water', `pg-boat-water-${id}`).replaceAll('nile-hull', `pg-boat-hull-${id}`)
    .replace('class="pg-boat-craft"', `class="pg-boat-craft" style="transform:rotate(${angle}deg);transform-origin:380px 252px"`)
    .replace('<!-- animal-passengers -->', passengers('left', left) + passengers('right', right));
  return html`<div class=${`pg-boat-river ${balanced ? 'pg-boat-river-balanced' : ''}`} data-boat-angle=${angle} dangerouslySetInnerHTML=${{ __html: art }}></div>`;
}

function AnimalGroups({ rows, side }) {
  const passengers = side ? rows.filter(row => row.side === side) : rows;
  return html`<div class="pg-boat-groups" data-boat-side=${side} aria-label=${side ? `${passengers.length} animals on the ${side}` : `${passengers.length} animals waiting`}>
    ${Object.keys(BOAT_ANIMALS).map(animal => {
      const count = passengers.filter(row => row.animal === animal).length;
      return count ? html`<span class="pg-boat-seat" key=${animal}><${Animal} animal=${animal}/><b>×${count}</b><${Dots} weight=${BOAT_ANIMALS[animal].weight}/></span>` : null;
    })}
  </div>`;
}

function Scale({ left, right, balanced, pending }) {
  return html`<div class=${`pg-boat-scale ${balanced ? 'pg-boat-scale-balanced' : ''}`} aria-label=${pending ? 'Choices are secret' : `Left weight ${left}, right weight ${right}`}>
    <span>← <b>${pending ? '?' : left}</b></span><span class="pg-boat-scale-icon" aria-hidden="true">${pending ? '🤫' : balanced ? '⚖️' : '↔️'}</span><span><b>${pending ? '?' : right}</b> →</span>
  </div>`;
}

function SideList({ side, rows, players, earned = [] }) {
  return html`<div class="pg-boat-side-list" data-boat-side=${side}>
    ${rows.filter(row => row.side === side).map(row => html`<span key=${row.id} class=${`pg-boat-seat ${earned.includes(row.id) ? 'pg-boat-seat-earned' : ''}`}>
      <${Animal} animal=${row.animal}/><span class="pg-boat-seat-name">${players.find(player => player.id === row.id)?.name || '★'}</span><${Dots} weight=${row.weight}/>${earned.includes(row.id) && html`<span class="pg-boat-star" aria-label="100 points">★</span>`}
    </span>`)}
  </div>`;
}

export function BoatTV({ view }) {
  const s = view.scene;
  const pending = s.phase === 'choose';
  const ended = s.phase === 'roundEnd';
  const large = s.animals.length > 24;
  const leftSeats = Math.max(1, s.rows.filter(row => row.side === 'left').length);
  const rightSeats = Math.max(1, s.rows.filter(row => row.side === 'right').length);
  return html`<section class=${`pg-boat-board pg-boat-phase-${s.phase} ${s.animals.length > 12 ? 'pg-boat-crowded' : ''}`} data-boat-phase=${s.phase}>
    <div class="pg-boat-status">
      <span class="pg-boat-status-glyph" aria-label=${pending ? 'Choose a side in secret' : s.phase === 'rescue' ? 'Everyone has one rescue move' : s.balanced ? 'Balanced boat' : 'Try again'}>${pending ? '🤫' : s.phase === 'rescue' ? '🛟' : s.balanced ? '⭐' : '💦'}</span>
      <${Scale} left=${s.left} right=${s.right} balanced=${s.balanced} pending=${pending}/>
      <span class="pg-boat-status-count" aria-label=${`${s.decided} of ${s.expected} choices ready`}>${['choose', 'rescue'].includes(s.phase) ? `${s.decided} / ${s.expected}` : ended && s.balanced ? '+100' : '↔'}</span>
    </div>
    <${BoatArt} rows=${s.rows} pending=${pending} balanced=${s.balanced} id="tv"/>
    ${large ? pending ? html`<${AnimalGroups} rows=${s.animals}/>` : html`<div class="pg-boat-shores pg-boat-group-shores"><${AnimalGroups} side="left" rows=${s.rows}/><span class="pg-boat-shore-middle" aria-hidden="true">${ended ? s.balanced ? '★' : '🛟' : '⛵'}</span><${AnimalGroups} side="right" rows=${s.rows}/></div>` : pending ? html`<div class="pg-boat-queue" aria-label="Animals waiting to board">${s.animals.map(animal => html`<span class="pg-boat-seat" key=${animal.id}><${Animal} animal=${animal.animal}/><span class="pg-boat-seat-name">${view.players.find(player => player.id === animal.id)?.name || '★'}</span><${Dots} weight=${animal.weight}/></span>`)}</div>` : html`<div class="pg-boat-shores" style=${`--pg-boat-left:${leftSeats}fr;--pg-boat-right:${rightSeats}fr`}><${SideList} side="left" rows=${s.rows} players=${view.players} earned=${s.earned}/><span class="pg-boat-shore-middle" aria-hidden="true">${ended ? s.balanced ? '★' : '🛟' : '⛵'}</span><${SideList} side="right" rows=${s.rows} players=${view.players} earned=${s.earned}/></div>`}
    <p class="pg-boat-caption">${pending ? 'Pick a side in secret' : s.phase === 'rescue' ? 'One rescue move each. Keep your side or switch!' : ended ? s.balanced ? 'Everyone aboard earns a star!' : 'A splash! A fresh boat is coming.' : s.balanced ? 'Perfect balance!' : 'Work together to save the boat'}</p>
  </section>`;
}

export function BoatPhone({ view, send }) {
  const u = ui();
  const s = view.scene, mine = s.mine;
  if (!mine) return html`<div class="pg-boat-phone pg-boat-wait"><span class="pg-boat-wait-glyph" aria-hidden="true">🏖️</span><p>${u ? u.pgBoatNext : 'Next boat ⛵'}</p></div>`;
  const choosing = ['choose', 'rescue'].includes(s.phase);
  const eligible = choosing && mine.eligible;
  const picked = mine.choice !== null;
  const ownRow = s.rows.find(row => row.id === mine.id);
  const earned = s.earned.includes(mine.id);
  return html`<section class=${`pg-boat-phone pg-boat-phase-${s.phase}`} data-boat-phase=${s.phase}>
    <div class="pg-boat-own">
      <span class="pg-boat-own-label">${view.me?.name || ''}</span>
      <${Animal} animal=${mine.animal}/>
      <${Dots} weight=${mine.weight}/>
    </div>
    ${choosing ? html`
      <div class="pg-boat-phone-cue" aria-hidden="true">${s.phase === 'rescue' ? '🛟' : '🤫'} ${picked ? '🔒' : '👇'}</div>
      ${eligible ? html`<div class="pg-boat-choices">
        ${['left', 'right'].map(side => html`<button key=${side} type="button" class=${`pg-boat-paddle ${mine.choice === side ? 'pg-boat-picked' : ''} ${s.phase === 'rescue' && mine.initial === side ? 'pg-boat-current' : ''}`} data-boat-pick=${side} aria-label=${`Put your ${BOAT_ANIMALS[mine.animal].label.toLowerCase()} on the ${side}`} aria-pressed=${mine.choice === side} disabled=${picked || s.paused} onClick=${() => send({ choice: side })}>
          <span class="pg-boat-arrow" aria-hidden="true">${side === 'left' ? '←' : '→'}</span><${Animal} animal=${mine.animal}/>${mine.choice === side && html`<span class="pg-boat-paddle-check" aria-hidden="true">✓</span>`}
        </button>`)}
      </div>` : html`<div class="pg-boat-ashore" aria-label="You stayed ashore this round">🏖️</div>`}
      <p class="pg-boat-caption">${!eligible ? (u ? u.pgBoatCatchNext : 'Catch the next boat!') : picked ? (u ? u.pgBoatLocked : 'Locked in. Watch the TV!') : s.phase === 'rescue' ? (u ? u.pgBoatKeepOrSwitch : 'Keep your side or switch') : (u ? u.pgBoatPickSecret : 'Pick a side in secret')}</p>
      ${s.phase === 'rescue' && html`<div class="pg-boat-current-side" aria-label=${`Your first choice was ${mine.initial}`}><span aria-hidden="true">${mine.initial === 'left' ? '←' : '→'} 🛟</span></div>`}
    ` : html`
      <${BoatArt} rows=${s.rows} balanced=${s.balanced} id="phone"/>
      <${Scale} left=${s.left} right=${s.right} balanced=${s.balanced}/>
      <div class="pg-boat-phone-result" role="status">${s.phase === 'roundEnd' ? earned ? '⭐ +100' : '💦' : s.balanced ? '⭐' : '🛟'}</div>
      <p class="pg-boat-caption">${s.phase === 'roundEnd' ? earned ? (u ? u.pgBoatSafe : 'Your animal is safe!') : ownRow ? (u ? u.pgBoatFreshNext : 'Fresh boat next round') : (u ? u.pgBoatCatchNext : 'Catch the next boat!') : s.balanced ? (u ? u.pgBoatTogether : 'You did it together!') : (u ? u.pgBoatGetReady : 'Get ready for your rescue move')}</p>
    `}
  </section>`;
}

export function BoatDemo({ phone = false }) {
  const [side, setSide] = useState('left');
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    if (touched) return;
    const timer = setInterval(() => setSide(previous => previous === 'left' ? 'right' : 'left'), 3_000);
    return () => clearInterval(timer);
  }, [touched]);
  const rows = [
    { id: 'demo-camel', animal: 'camel', weight: 3, side: 'left' },
    { id: 'demo-penguin', animal: 'penguin', weight: 2, side: 'right' },
    { id: 'demo-goose', animal: 'goose', weight: 1, side },
  ];
  return html`<div class=${`pg-boat-demo ${phone ? 'pg-boat-demo-phone' : ''}`}>
    <${BoatArt} rows=${rows} balanced=${side === 'right'} id="demo"/>
    <div class="pg-boat-demo-paddles">${['left', 'right'].map(choice => html`<button type="button" aria-label=${`Try goose on the ${choice}`} aria-pressed=${side === choice} onClick=${() => { setTouched(true); setSide(choice); }}>${choice === 'left' ? '← 🪿' : '🪿 →'}</button>`)}<span aria-label=${side === 'right' ? 'Balanced' : 'Move the goose'}>${side === 'right' ? '⭐' : '🛟'}</span></div>
  </div>`;
}
