import { html, useEffect, useRef, useState } from '/vendor/preact.js';
import { playCue, stopCues, unlockCues, cuesReady } from '/picture-audio.js';
import { MASHUP_CUES, mashupItem } from '/picture-mashup-data.js';
import { ui } from '/i18n-core.js';

// A gesture always offers a local replay, including on an iPhone whose browser
// blocked the TV's first automatic sound. Each TV has its own audio permission.
function CuePlayer({ cues, round, phase, paused = false, auto = false, compact = false }) {
  const [step, setStep] = useState(-1);
  const [blocked, setBlocked] = useState(false);
  const [busy, setBusy] = useState(false);
  const playback = useRef({ token: 0, timers: [], live: true });
  const cancel = () => {
    playback.current.token++;
    for (const timer of playback.current.timers) clearTimeout(timer);
    playback.current.timers = [];
    stopCues();
  };
  const sequence = () => {
    cancel();
    const token = playback.current.token;
    const first = playCue(cues[0]);
    const second = playCue(cues[1], 1.15);
    if (!first || !second) {
      cancel(); setBlocked(true); setBusy(false); setStep(-1); return false;
    }
    setBlocked(false); setBusy(true); setStep(0);
    playback.current.timers.push(setTimeout(() => {
      if (playback.current.live && token === playback.current.token) setStep(1);
    }, 1150));
    playback.current.timers.push(setTimeout(() => {
      if (playback.current.live && token === playback.current.token) { setStep(-1); setBusy(false); }
    }, 2150));
    return true;
  };
  const play = async () => {
    if (paused || busy) return;
    const token = playback.current.token;
    const ready = await unlockCues();
    if (!playback.current.live || token !== playback.current.token) return;
    if (!ready) { setBlocked(true); return; }
    sequence();
  };
  useEffect(() => {
    playback.current.live = true;
    return () => { playback.current.live = false; cancel(); };
  }, []);
  useEffect(() => {
    cancel(); setStep(-1); setBusy(false); setBlocked(false);
    if (auto && phase === 'listen' && !paused) {
      if (cuesReady()) sequence();
      else setBlocked(true);
    }
    return cancel;
  }, [round, phase, paused, auto]);
  return html`<div class=${`pg-mashup-player ${compact ? 'pg-mashup-player-compact' : ''}`} data-mashup-player>
    <div class="pg-mashup-sound-path" aria-hidden="true"><span class=${step === 0 ? 'pg-mashup-sounding' : ''}>🐾<small>1</small></span><i>＋</i><span class=${step === 1 ? 'pg-mashup-sounding' : ''}>♫<small>2</small></span></div>
    <button class="pg-mashup-replay" data-mashup-replay aria-label="Play both sounds" disabled=${paused || busy} onClick=${play}>
      <span aria-hidden="true">${busy ? '♫' : '▶'}</span><span class="pg-mashup-sound-waves" aria-hidden="true">◖◖</span>
    </button>
    ${blocked && html`<p class="pg-mashup-audio-help" role="status">${compact && ui() ? ui().pgMashupTapPlay : '🔊 Tap ▶ to hear the sounds'}</p>`}
  </div>`;
}

function Performer({ animal, instrument, reveal = false }) {
  const singer = mashupItem(animal);
  const music = mashupItem(instrument);
  return html`<div class=${`pg-mashup-stage ${reveal ? 'pg-mashup-stage-reveal' : ''}`} data-mashup-stage=${reveal ? 'revealed' : 'mystery'}>
    <svg class="pg-mashup-scenery" viewBox="0 0 640 400" aria-hidden="true">
      <defs><linearGradient id="pg-mashup-curtain" x2="0" y2="1"><stop stop-color="#2c615b"/><stop offset="1" stop-color="#173f41"/></linearGradient></defs>
      <rect x="5" y="5" width="630" height="390" rx="33" fill="url(#pg-mashup-curtain)" stroke="#d5b370" stroke-width="6"/>
      <path d="M132 20 24 356h305ZM508 20 616 356H311Z" fill="#fbe3a0" opacity=".1"/>
      <path d="M45 25v330M86 25v330M554 25v330M595 25v330" stroke="#0b3335" stroke-width="18" opacity=".27"/>
      <ellipse cx="320" cy="351" rx="251" ry="28" fill="#102e31"/>
      <path d="M58 353h524l26 32H32Z" fill="#d5b370"/><path d="M58 353h524" stroke="#f7ecd6" stroke-width="4"/>
      <path d="m94 99 5 14 15 1-12 9 4 15-12-9-13 9 5-15-13-9 16-1ZM550 125l4 10 11 1-9 7 3 11-9-7-10 7 4-11-9-7 11-1ZM468 75l3 8 9 1-7 5 2 9-7-5-7 5 2-9-7-5 9-1Z" fill="#edc760"/>
      <path d="M320 7v40" stroke="#e9d9ba" stroke-width="4"/><circle cx="320" cy="62" r="24" fill="#edc760"/><path d="M296 62h48M320 38v48M304 44l33 34m-33 0 33-34" stroke="#f7ecd6" stroke-width="2" opacity=".65"/>
    </svg>
    <div class=${`pg-mashup-performer ${reveal ? 'pg-mashup-performer-visible' : ''}`}>
      <div class="pg-mashup-performer-head" aria-label=${reveal ? singer?.name : 'Mystery animal'}>${reveal ? singer?.icon : '❔'}</div>
      <div class="pg-mashup-performer-body"><span aria-hidden="true">✦</span></div>
      <div class="pg-mashup-performer-instrument" aria-label=${reveal ? music?.name : 'Mystery instrument'}>${reveal ? music?.icon : '♫'}</div>
      <div class="pg-mashup-performer-feet" aria-hidden="true">● ●</div>
    </div>
    ${reveal && html`<div class="pg-mashup-confetti" aria-hidden="true">✦ ✧ ✦</div>`}
  </div>`;
}

function ChoiceRow({ ids, category, pick, locked, disabled, reveal, answer, onPick }) {
  return html`<div class="pg-mashup-choice-group" data-mashup-category=${category}>
    <span class="pg-mashup-category-icon" aria-hidden="true">${category === 'animal' ? '🐾' : '♫'}<small>${category === 'animal' ? '1' : '2'}</small></span>
    <div class="pg-mashup-choices" role="group" aria-label=${category === 'animal' ? 'Choose the animal sound' : 'Choose the instrument sound'}>
      ${ids.map(id => {
        const item = mashupItem(id);
        const selected = pick === id;
        const correct = reveal && answer === id;
        const wrong = reveal && selected && !correct;
        return html`<button key=${id} class=${`pg-mashup-choice ${selected ? 'pg-mashup-selected' : ''} ${correct ? 'pg-mashup-correct' : ''} ${wrong ? 'pg-mashup-wrong' : ''}`} style=${{ '--pg-mashup-item': item.color }} aria-label=${item.name} aria-pressed=${selected} disabled=${disabled || locked || reveal} data-mashup-choice=${id} onClick=${() => onPick(category, id)}>
          <span aria-hidden="true">${item.icon}</span>${(correct || selected) && html`<b aria-label=${correct ? 'Correct sound' : locked ? 'Answer locked' : 'Selected'}>${wrong ? '×' : '✓'}</b>`}
        </button>`;
      })}
    </div>
  </div>`;
}

export function MashupTV({ view, sound }) {
  const s = view.scene;
  const reveal = s.phase === 'roundEnd';
  const awards = Object.values(s.gains ?? {});
  return html`<div class=${`pg-mashup-tv pg-mashup-phase-${s.phase}`}>
    <${Performer} animal=${s.answer?.animal} instrument=${s.answer?.instrument} reveal=${reveal}/>
    <div class="pg-mashup-tv-side">
      ${reveal ? html`<div class="pg-mashup-band" data-mashup-answer aria-label=${`${mashupItem(s.answer.animal).name} and ${mashupItem(s.answer.instrument).name}`}><span>${mashupItem(s.answer.animal).icon}</span><i>＋</i><span>${mashupItem(s.answer.instrument).icon}</span></div>
        <div class="pg-mashup-family-stars" aria-label=${`${awards.filter(points => points === 100).length} players matched both sounds`}><span aria-hidden="true">🌟</span><strong>${awards.filter(points => points === 100).length}<small> / ${s.total}</small></strong></div>`
        : html`<div class="pg-mashup-listen-symbol" aria-hidden="true">${s.phase === 'listen' ? '🎧' : '📱'}</div>`}
      <${CuePlayer} cues=${s.cues} round=${s.round} phase=${s.phase} paused=${s.paused} auto=${sound}/>
      ${!reveal && html`<p class="pg-mashup-answered" aria-label=${`${s.answered} of ${s.total} players chose both sounds`}><span aria-hidden="true">📱 ✓</span><b data-mashup-answered>${s.answered}<small> / ${s.total}</small></b></p>`}
    </div>
  </div>`;
}

export function MashupPhone({ view, send }) {
  const s = view.scene;
  const reveal = s.phase === 'roundEnd';
  const awaiting = s.phase === 'listen';
  const pick = (category, choice) => send({ category, choice });
  return html`<div class=${`pg-mashup-phone pg-mashup-phase-${s.phase}`}>
    ${reveal && html`<div class="pg-mashup-phone-reveal" data-mashup-phone-award=${s.award ?? 0}><span class="pg-mashup-revealed-duo">${mashupItem(s.answer.animal).icon} ${mashupItem(s.answer.instrument).icon}</span><span class="pg-mashup-award" aria-label=${`${s.award ?? 0} points earned`}>${s.award === 100 ? '🌟🌟' : s.award === 50 ? '⭐' : '🎧'}<b>+${s.award ?? 0}</b></span></div>`}
    <${CuePlayer} cues=${s.cues} round=${s.round} phase=${s.phase} paused=${s.paused} compact=${true}/>
    <div class="pg-mashup-phone-choices" data-mashup-locked=${s.locked ? 'true' : 'false'}>
      <${ChoiceRow} ids=${s.animals} category="animal" pick=${s.pick?.animal} locked=${s.locked} disabled=${awaiting || s.paused} reveal=${reveal} answer=${s.answer?.animal} onPick=${pick}/>
      <${ChoiceRow} ids=${s.instruments} category="instrument" pick=${s.pick?.instrument} locked=${s.locked} disabled=${awaiting || s.paused} reveal=${reveal} answer=${s.answer?.instrument} onPick=${pick}/>
    </div>
    <div class="pg-mashup-phone-status" role="status" aria-live="polite">${reveal ? html`<span aria-label="Round complete">✓</span>` : s.locked ? html`<span aria-label="Both answers locked">🔒 ✓ ✓</span>` : awaiting ? html`<span aria-label="Listen to the sounds first">🎧 → 🐾 ＋ ♫</span>` : html`<span aria-label="Pick one animal and one instrument">${s.pick?.animal ? '✓' : '☝'} 🐾 ＋ ${s.pick?.instrument ? '✓' : '☝'} ♫</span>`}</div>
  </div>`;
}

export function MashupDemo({ phone = false }) {
  const [active, setActive] = useState(null);
  const [played, setPlayed] = useState(false);
  const generation = useRef(0);
  const timers = useRef([]);
  const clearDemoTimers = () => { for (const timer of timers.current) clearTimeout(timer); timers.current = []; };
  useEffect(() => () => { generation.current++; clearDemoTimers(); stopCues(); }, []);
  const trySound = async id => {
    const token = ++generation.current;
    clearDemoTimers(); stopCues();
    if (!await unlockCues() || token !== generation.current) return;
    playCue(id); setActive(id);
    timers.current.push(setTimeout(() => { if (token === generation.current) setActive(null); }, 850));
  };
  return html`<div class=${`pg-mashup-demo ${phone ? 'pg-mashup-demo-phone' : ''}`} data-mashup-demo>
    <div class="pg-mashup-demo-example"><span aria-hidden="true">🐦 ＋ 🔔</span><button aria-label="Play the example bird and bell" data-mashup-demo-play onClick=${async () => {
      const token = ++generation.current; clearDemoTimers(); stopCues();
      if (!await unlockCues() || token !== generation.current) return;
      playCue('bird'); playCue('bell', 1.15); setPlayed(true); setActive('bird');
      timers.current.push(setTimeout(() => { if (token === generation.current) setActive('bell'); }, 1150));
      timers.current.push(setTimeout(() => { if (token === generation.current) setActive(null); }, 2150));
    }}><span aria-hidden="true">▶ 🔊</span></button></div>
    <div class="pg-mashup-demo-pads">${MASHUP_CUES.map(item => html`<button key=${item.id} data-try-sound=${item.id} class=${active === item.id ? 'pg-mashup-demo-active' : ''} aria-label=${`Try the ${item.name.toLowerCase()} sound`} onClick=${() => trySound(item.id)}><span aria-hidden="true">${item.icon}</span>${played && (item.id === 'bird' || item.id === 'bell') && html`<b aria-hidden="true">✓</b>`}</button>`)}</div>
  </div>`;
}
