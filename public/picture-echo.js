import { html, useEffect, useRef, useState } from '/vendor/preact.js';
import { Person, byId, serverNow } from '/shared.js';
import { playCue, stopCues, unlockCues, cuesReady } from '/picture-audio.js';
import { ECHO_NOTES, echoFrame } from '/picture-echo-data.js';
import { ui } from '/i18n-core.js';

// Components remount between rounds. Keep the person's sound choice for
// this tab so a new leader never switches their sound back on.
let echoTVMuted = false;
let echoPhoneSound = false;

function Instrument({ note, lit = false }) {
  if (note === undefined || note === null) return html`<span class="pg-echo-empty" aria-hidden="true">·</span>`;
  const common = { viewBox: '0 0 120 120', class: `pg-echo-instrument${lit ? ' pg-echo-instrument-lit' : ''}`, role: 'img', 'aria-label': ECHO_NOTES[note]?.label ?? '' };
  if (note === 1) return html`<svg ...${common}>
    <path d="M18 45v42c0 12 84 12 84 0V45" fill="#8e1f2f" stroke="#2a1518" stroke-width="4"/>
    <path d="m22 48 13 40 14-38 14 42 13-42 13 38 11-40" fill="none" stroke="#e8b23a" stroke-width="5"/>
    <ellipse cx="60" cy="45" rx="42" ry="15" fill="#f7ecd6" stroke="#2a1518" stroke-width="4"/>
    <path d="m15 17 42 26m47-28L69 43" stroke="#2a1518" stroke-width="7" stroke-linecap="round"/>
    <path d="m15 17 8 5m81-7-8 7" stroke="#e8b23a" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="48" cy="65" rx="3" ry="4" fill="#f7ecd6"/><ellipse cx="71" cy="65" rx="3" ry="4" fill="#f7ecd6"/>
    <path d="M51 74q9 9 18 0" fill="none" stroke="#f7ecd6" stroke-width="3" stroke-linecap="round"/>
  </svg>`;
  if (note === 2) return html`<svg ...${common}>
    <path d="M52 22v-6a8 8 0 0 1 16 0v6" fill="none" stroke="#2a1518" stroke-width="5"/>
    <path d="M28 66c4-12 0-39 32-43 32 4 28 31 32 43l9 17H19Z" fill="#e8b23a" stroke="#2a1518" stroke-width="4" stroke-linejoin="round"/>
    <path d="M35 64c2-13 0-22 13-29" stroke="#fff0c1" stroke-width="6" fill="none" stroke-linecap="round"/>
    <ellipse cx="60" cy="84" rx="41" ry="8" fill="#cc8e21" stroke="#2a1518" stroke-width="4"/>
    <path d="M51 91a9 9 0 0 0 18 0" fill="#8e1f2f" stroke="#2a1518" stroke-width="4"/>
    <path d="m11 36 7 6m84 0 7-6M5 61h9m92 0h9" stroke="#1e4b3b" stroke-width="5" stroke-linecap="round"/>
  </svg>`;
  return html`<svg ...${common}>
    <path d="m35 92-17-31c-5-8 3-13 8-7l10 13-7-31c-2-8 7-11 10-3l11 25-2-34c0-9 10-9 11 0l6 30 3-26c2-9 11-7 10 2l-1 35 6-14c4-8 13-3 10 5L79 91q-21 17-44 1Z" fill="#f0bd83" stroke="#2a1518" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="m26 95 14 16 26-10-12-14" fill="#1e4b3b" stroke="#2a1518" stroke-width="3"/>
    <path d="m53 9 1-7M78 14l5-8M29 22l-5-6M98 37l10-2" stroke="#e8b23a" stroke-width="5" stroke-linecap="round"/>
    <path d="M47 70q12-7 20 1" stroke="#bd7845" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

function Slots({ length, pattern = [], matches, active = -1, compact = false }) {
  return html`<div class=${`pg-echo-slots${compact ? ' pg-echo-slots-compact' : ''}`} aria-label="Tune beats" data-echo-slots>
    ${Array.from({ length }, (_, index) => html`<div key=${index} class=${`pg-echo-slot ${index === active ? 'pg-echo-slot-active' : ''} ${matches?.[index] === true ? 'pg-echo-correct' : matches?.[index] === false ? 'pg-echo-miss' : ''}`} data-echo-beat=${index}>
      <${Instrument} note=${pattern[index]} />
      ${matches && html`<small aria-hidden="true">${matches[index] ? '✓' : '↻'}</small>`}
    </div>`)}
  </div>`;
}

function Keys({ active = -1, onNote, disabled = false, demo = false }) {
  return html`<div class="pg-echo-keys" role=${onNote ? 'group' : undefined} aria-label=${onNote ? 'Choose a sound' : 'Listen to the sounds'}>
    ${ECHO_NOTES.map((note, i) => onNote ? html`<button key=${note.id} class=${`pg-echo-key pg-echo-key-${note.id} ${active === i ? 'pg-echo-key-lit' : ''}`} type="button" disabled=${disabled}
      aria-label=${`Play ${note.label.toLowerCase()}`} data-echo-note=${i} data-echo-demo=${demo || undefined} onClick=${() => onNote(i)}><${Instrument} note=${i} lit=${active === i} /></button>`
      : html`<div key=${note.id} class=${`pg-echo-key pg-echo-key-${note.id} ${active === i ? 'pg-echo-key-lit' : ''}`} data-echo-lit=${active === i ? note.id : undefined}><${Instrument} note=${i} lit=${active === i} /></div>`)}
  </div>`;
}

function usePlayback(s, audible) {
  const [frame, setFrame] = useState({ active: -1, beat: -1, pass: 0 });
  const last = useRef('');
  useEffect(() => {
    last.current = '';
    if (s.phase !== 'listen') { setFrame({ active: -1, beat: -1, pass: 0 }); return; }
    const update = () => {
      const actual = s.durationMs ?? s.listenMs;
      const remaining = s.paused ? s.remainingMs : Math.max(0, (s.endsAt ?? serverNow()) - serverNow());
      const elapsed = (actual - (remaining ?? actual)) * (s.listenMs / actual);
      const next = echoFrame(s.length, s.tempoMs, Math.max(0, elapsed));
      setFrame(next);
      const key = `${next.pass}/${next.beat}`;
      if (!s.paused && audible && next.active >= 0 && last.current !== key) {
        playCue(ECHO_NOTES[s.pattern[next.active]]?.id);
        last.current = key;
      }
    };
    update();
    const timer = setInterval(update, 40);
    return () => { clearInterval(timer); stopCues(); };
  }, [s.phase, s.round, s.endsAt, s.paused, s.durationMs, s.remainingMs, audible]);
  return frame;
}

function SoundButton({ enabled, onToggle }) {
  return html`<button type="button" class="pg-echo-sound" aria-label=${enabled ? 'Mute echo sounds' : 'Enable echo sounds'} aria-pressed=${enabled} onClick=${onToggle} data-echo-sound>${enabled ? '🔊' : '🔇'}</button>`;
}

function Leader({ view }) {
  return html`<div class="pg-echo-leader"><span aria-hidden="true">🌟</span><${Person} p=${byId(view)(view.scene.leader)} /></div>`;
}

function RoundResult({ view, phone = false }) {
  const u = phone ? ui() : null;
  const s = view.scene;
  const isLeader = view.me?.id === s.leader;
  const points = s.gains?.[view.me?.id] ?? 0;
  const followers = (s.resultRows ?? []).filter(row => !row.leader);
  const crowd = (s.resultRows?.length ?? 0) > 24;
  return html`<div class=${`pg-echo-result ${phone ? 'pg-echo-result-phone' : ''}`} data-echo-result>
    <div class="pg-echo-result-mark" aria-hidden="true">${s.skipped ? '💤' : s.perfect ? '🌟' : '🎶'}</div>
    <p class="pg-echo-caption">${s.skipped ? (u ? u.pgEchoNewLeader : 'A new leader next!') : s.perfect ? (u ? u.pgEchoPerfect : 'Perfect family echo!') : (u ? u.pgEchoHeresTune : 'Here’s the tune!')}</p>
    ${!s.skipped && html`<${Slots} length=${s.length} pattern=${s.pattern} compact=${phone} />`}
    ${phone && !s.skipped && html`<div class="pg-echo-your-result">
      ${isLeader ? html`<span aria-label="You led the tune">🌟</span>` : html`<${Slots} length=${s.length} pattern=${s.grade?.answer ?? []} matches=${s.grade?.matches} compact />`}
      <strong class="pg-echo-points">+${points}</strong>
    </div>`}
    ${!phone && !s.skipped && crowd && html`<div class="pg-echo-crowd" data-echo-crowd>
      <div aria-label=${`${followers.filter(row => row.perfect).length} of ${followers.length} perfect echoes`}><span aria-hidden="true">⭐</span><strong>${followers.filter(row => row.perfect).length}<small> / ${followers.length}</small></strong></div>
      <div aria-label=${`${followers.filter(row => row.answered).length} of ${followers.length} echoes submitted`}><span aria-hidden="true">🎶</span><strong>${followers.filter(row => row.answered).length}<small> / ${followers.length}</small></strong></div>
      <p><span aria-hidden="true">📱</span> Your points are on your phone</p>
    </div>`}
    ${!phone && !s.skipped && !crowd && html`<div class=${`pg-echo-chorus ${(s.resultRows?.length ?? 0) > 12 ? 'pg-echo-chorus-many' : ''}`}>
      ${(s.resultRows ?? []).map(row => html`<div key=${row.id} class=${`pg-echo-chorister ${row.perfect ? 'pg-echo-chorister-perfect' : ''}`}><span aria-hidden="true">${row.leader ? '🌟' : row.perfect ? '✓' : row.answered ? '🎵' : '·'}</span><${Person} p=${byId(view)(row.id)} /><b>+${row.points}</b></div>`)}
    </div>`}
  </div>`;
}

export function EchoTV({ view, sound }) {
  const s = view.scene;
  const [localSound, setLocalSound] = useState(false);
  const [audioReady, setAudioReady] = useState(cuesReady() && !echoTVMuted);
  useEffect(() => {
    if (!sound) setLocalSound(false);
    else setAudioReady(cuesReady() && !echoTVMuted);
  }, [sound]);
  const audible = audioReady && (sound || localSound);
  const frame = usePlayback(s, audible);
  const toggleSound = async () => {
    if (audible) { echoTVMuted = true; setLocalSound(false); setAudioReady(false); stopCues(); return; }
    const ready = await unlockCues();
    echoTVMuted = !ready; setAudioReady(ready); setLocalSound(ready);
  };
  if (s.phase === 'roundEnd') return html`<div class="pg-echo pg-echo-tv"><${RoundResult} view=${view} /></div>`;
  return html`<section class=${`pg-echo pg-echo-tv pg-echo-phase-${s.phase}`} data-echo-phase=${s.phase}>
    <div class="pg-echo-top"><${Leader} view=${view} /><${SoundButton} enabled=${audible} onToggle=${toggleSound} /></div>
    <p class="pg-echo-caption">${s.phase === 'create' ? 'Make a little tune!' : s.phase === 'listen' ? 'Watch and listen…' : 'Echo it on your phone!'}</p>
    ${s.phase === 'create' ? html`<div class="pg-echo-compose-stage"><span class="pg-echo-baton" aria-hidden="true">🪄</span><${Slots} length=${s.length} pattern=${Array.from({length: s.composedCount}, () => null)} /><div class="pg-echo-progress" aria-label=${`${s.composedCount} of ${s.length} beats chosen`}>${Array.from({length:s.length},(_,i)=>html`<span class=${i<s.composedCount?'pg-echo-dot-chosen':''}>${i<s.composedCount?'♪':'·'}</span>`)}</div></div>`
      : html`<div class="pg-echo-performance"><${Keys} active=${s.phase === 'listen' && frame.active >= 0 ? s.pattern[frame.active] : -1} />
        ${s.phase === 'listen' ? html`<${Slots} length=${s.length} pattern=${s.pattern.map((note,i) => frame.pass > 0 || frame.beat >= i ? note : undefined)} active=${frame.active} />`
          : html`<div class="pg-echo-copy-count" aria-label=${`${s.answered} of ${s.total} echoes ready`}><span aria-hidden="true">📱</span><strong>${s.answered}<small> / ${s.total}</small></strong></div>`}
      </div>`}
  </section>`;
}

export function EchoPhone({ view, send }) {
  const u = ui();
  const s = view.scene;
  const [audible, setAudible] = useState(echoPhoneSound && cuesReady());
  const frame = usePlayback(s, audible);
  const leader = view.me?.id === s.leader;
  const active = s.phase === 'create' && leader || s.phase === 'copy' && !leader && !s.submitted;
  const draft = s.draft ?? [];
  const toggleSound = async () => {
    if (audible) { echoPhoneSound = false; setAudible(false); stopCues(); return; }
    echoPhoneSound = await unlockCues(); setAudible(echoPhoneSound);
  };
  const note = async i => {
    if (!active || draft.length >= s.length || s.paused) return;
    send({ choice: i });
    if (audible) {
      const ready = await unlockCues();
      if (ready) { setAudible(true); playCue(ECHO_NOTES[i].id); }
    }
  };
  if (s.phase === 'roundEnd') return html`<div class="pg-echo pg-echo-phone"><${RoundResult} view=${view} phone /></div>`;
  return html`<section class=${`pg-echo pg-echo-phone pg-echo-phase-${s.phase}`} data-echo-phase=${s.phase}>
    <div class="pg-echo-top"><${Leader} view=${view} /><${SoundButton} enabled=${audible} onToggle=${toggleSound} /></div>
    <p class="pg-echo-caption">${s.phase === 'listen' ? (u ? u.pgEchoWatchListen : 'Watch and listen…') : active ? leader ? (u ? u.pgEchoMakeTune : 'Your turn to make a tune!') : (u ? u.pgEchoTapOrder : 'Tap the same order!') : s.submitted ? (u ? u.pgEchoSent : 'Echo sent!') : leader && s.phase === 'copy' ? (u ? u.pgEchoFamilyEchoing : 'Your family is echoing!') : (u ? u.pgEchoWatchLeader : 'Watch the leader!')}</p>
    ${s.phase === 'listen' ? html`<div class="pg-echo-phone-listen"><${Keys} active=${frame.active >= 0 ? s.pattern[frame.active] : -1} /><${Slots} length=${s.length} pattern=${s.pattern.map((value,i)=>frame.pass > 0 || frame.beat >= i ? value : undefined)} active=${frame.active} compact /></div>`
      : active ? html`<div class="pg-echo-input"><${Slots} length=${s.length} pattern=${draft} compact /><${Keys} onNote=${note} disabled=${s.paused || draft.length >= s.length} />
        <div class="pg-echo-actions"><button type="button" aria-label="Undo last beat" data-echo-undo disabled=${!draft.length || s.paused} onClick=${() => send({action:'undo'})}>↶</button>
          <button type="button" aria-label=${leader ? 'Play my tune' : 'Send my echo'} data-echo-submit disabled=${draft.length !== s.length || s.paused} onClick=${() => send({action:'submit'})}>${leader ? '▶' : '✓'}</button></div>
      </div>`
      : html`<div class="pg-echo-wait"><span class="pg-echo-wait-icon" aria-hidden="true">${s.submitted ? '✓' : leader ? '🌟' : '🎶'}</span><${Slots} length=${s.length} pattern=${s.submitted ? draft : []} compact /></div>`}
  </section>`;
}

export function EchoDemo({ sound = false }) {
  const pattern = [0, 1, 2];
  const [phase, setPhase] = useState('ready');
  const [active, setActive] = useState(-1);
  const [draft, setDraft] = useState([]);
  const [right, setRight] = useState(null);
  const timers = useRef([]);
  const cleanup = () => { timers.current.forEach(clearTimeout); timers.current = []; stopCues(); };
  useEffect(() => cleanup, []);
  const play = async () => {
    cleanup(); setDraft([]); setRight(null); setActive(-1); setPhase('listen');
    const ready = sound && await unlockCues();
    pattern.forEach((value,i) => {
      timers.current.push(setTimeout(() => { setActive(value); if (ready) playCue(ECHO_NOTES[value].id); }, 200 + i * 1050));
      timers.current.push(setTimeout(() => setActive(-1), 900 + i * 1050));
    });
    timers.current.push(setTimeout(() => setPhase('copy'), 3400));
  };
  const pick = i => {
    if (phase !== 'copy' || draft.length >= pattern.length) return;
    const next = [...draft, i];
    setDraft(next);
    if (sound && cuesReady()) playCue(ECHO_NOTES[i].id);
    if (next.length === pattern.length) {
      setRight(next.every((value,j) => value === pattern[j])); setPhase('done');
    }
  };
  return html`<div class=${`pg-echo pg-echo-demo pg-echo-demo-${phase}`} data-echo-demo-root>
    <div class="pg-echo-demo-top"><span aria-hidden="true">${phase === 'done' ? right ? '🌟' : '↻' : phase === 'copy' ? '👇' : '🎶'}</span><${Slots} length=${3} pattern=${phase === 'listen' ? pattern.map((v)=>v===active?v:undefined) : draft} compact />
      <button type="button" class="pg-echo-demo-play" aria-label="Watch and copy the example tune" disabled=${phase==='listen'} onClick=${play}>${phase==='ready'?'▶':'↻'}</button></div>
    <${Keys} active=${active} onNote=${pick} disabled=${phase!=='copy'} demo />
  </div>`;
}
