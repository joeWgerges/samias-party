import { html, useEffect, useState } from '/vendor/preact.js';
import { Person, byId, serverNow } from '/shared.js';
import { HUNT_HOMES } from '/picture-hunt-data.js';
import { ui } from '/i18n-core.js';

function HomeArt({ home, small = false }) {
  const cabin = home === 'cabin';
  const extra = {
    castle: html`<path d="M38 124V53H55V69H70V53H87V124M134 124V53H151V69H166V53H183V124" fill="#9f9cca"/><path d="M68 124V78H151V124" fill="#b9b7dc"/><path d="M94 124V104A16 16 0 0 1 126 104V124" fill="#57537e"/><path d="M47 54V24L75 35L47 44M175 54V24L147 35L175 44" fill="#db758b"/>`,
    igloo: html`<path d="M28 123A82 82 0 0 1 192 123Z" fill="#e6f5fb"/><path d="M38 85H182M61 57H159M31 109H188M77 43L68 85L65 122M141 43L153 85L157 123M103 42V85M109 85V123" fill="none" stroke="#8db9d0"/><path d="M83 125V107A27 27 0 0 1 137 107V125" fill="#90bdcf"/><path d="M97 125V108A13 13 0 0 1 123 108V125" fill="#355675"/>`,
    lighthouse: html`<path d="M75 125L88 49H132L145 125Z" fill="#fff5da"/><path d="M82 77H138L143 97H79Z" fill="#e56959"/><path d="M84 49V27H136V49Z" fill="#ffe58a"/><path d="M78 27L110 9L142 27Z" fill="#cf584c"/><path d="M99 125V106H121V125" fill="#385972"/><path d="M79 38L34 24M141 38L185 24" stroke="#e9bd42" stroke-width="8"/><path d="M21 132Q43 119 65 132T109 132T153 132T197 132" fill="none" stroke="#61a4c0" stroke-width="7"/>`,
    mushroom: html`<path d="M79 75H141L148 127H72Z" fill="#f7e3b2"/><path d="M27 80Q36 14 109 14Q182 14 193 80Z" fill="#dc6255"/><circle cx="74" cy="47" r="13" fill="#fff2d6"/><circle cx="135" cy="40" r="12" fill="#fff2d6"/><circle cx="161" cy="65" r="9" fill="#fff2d6"/><path d="M98 127V109A12 12 0 0 1 122 109V127" fill="#647d59"/>`,
    windmill: html`<path d="M69 127L87 58H133L151 127Z" fill="#e1bc8a"/><path d="M76 58L110 34L144 58Z" fill="#7d74a4"/><g fill="#f8f3d9"><path d="M111 62L61 15L48 31L102 70ZM111 62L158 15L172 31L119 70ZM111 62L160 108L146 122L103 70ZM111 62L62 109L48 95L103 55Z"/></g><circle cx="110" cy="63" r="10" fill="#8f7150"/><path d="M101 127V107H121V127" fill="#6b607f"/>`,
    tent: html`<path d="M25 126L108 24L192 126Z" fill="#e6a646"/><path d="M108 24L133 126H192Z" fill="#ba7547"/><path d="M68 126L108 57L140 126Z" fill="#4e7265"/><path d="M108 57V126" stroke="#f7e5b9"/><path d="M22 126H196M37 126L17 135M180 126L204 135" fill="none"/>`,
    boat: html`<path d="M23 95H197L171 126H55Z" fill="#ad7153"/><path d="M62 95V54H137V95" fill="#f3d6a0"/><path d="M51 54L99 24L147 54Z" fill="#5a9a9d"/><path d="M78 70H96V86H78ZM108 70H127V86H108Z" fill="#74b1c2"/><path d="M157 95V21L193 79H157" fill="#fff1cc"/><path d="M17 133Q40 121 63 133T109 133T155 133T201 133" fill="none" stroke="#5596b1" stroke-width="6"/>`,
    rocket: html`<path d="M84 103V58Q84 25 110 11Q136 25 136 58V103Z" fill="#f1f0df"/><path d="M84 75L60 112H84ZM136 75L160 112H136Z" fill="#d97176"/><path d="M91 103L101 131L110 115L119 131L129 103" fill="#e7af45"/><circle cx="110" cy="59" r="17" fill="#78b6cf"/><path d="M84 33Q109 22 136 33" fill="#d97176"/>`,
  }[home];
  if (extra) return html`<svg class=${`pg-hunt-home-art${small ? ' pg-hunt-small-art' : ''}`} viewBox="0 0 220 145" role="img" aria-label=${HUNT_HOMES.find(row => row.id === home)?.name}><rect x="2" y="2" width="216" height="141" rx="25" fill=${{ castle: '#ded9ef', igloo: '#d6e9f4', lighthouse: '#d8eaf0', mushroom: '#deebca', windmill: '#e5dff2', tent: '#e1ebc5', boat: '#cde4e9', rocket: '#dddaf0' }[home]}/><g stroke="#50615e" stroke-width="3" stroke-linejoin="round">${extra}</g></svg>`;
  return html`<svg class=${`pg-hunt-home-art${small ? ' pg-hunt-small-art' : ''}`} viewBox="0 0 220 145" role="img" aria-label=${cabin ? 'Tree cabin' : 'Pyramid home'}>
    <rect x="2" y="2" width="216" height="141" rx="25" fill=${cabin ? '#d6e8df' : '#f8df9b'} />
    <circle cx="180" cy="30" r="14" fill=${cabin ? '#fff7df' : '#e5a323'} />
    ${cabin ? html`<g stroke="#284f42" stroke-width="3" stroke-linejoin="round"><path d="M26 112V55M15 88H36M18 72H34"/><path d="M18 82L26 59L35 82ZM11 103L26 76L42 103" fill="#3e7853"/><path d="M72 71L116 34L161 71" fill="#c66545"/><path d="M78 70H155V124H78Z" fill="#ae704b"/><path d="M72 70L116 32L162 70L157 78L116 44L76 78Z" fill="#fff7e8"/><path d="M107 124V87H130V124" fill="#4d6957"/><path d="M87 83H101V99H87Z" fill="#ffe4a0"/><path d="M139 83H150V99H139Z" fill="#ffe4a0"/><path d="M182 121V63"/><path d="M168 89L182 54L198 89ZM161 111L182 76L205 111" fill="#3e7853"/></g><path d="M12 128Q72 115 119 128T210 126" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>` : html`<path d="M12 118Q61 91 113 115T209 115V141H12Z" fill="#e6b96f"/><path d="M27 120L97 29L169 120Z" fill="#d79743" stroke="#775134" stroke-width="3" stroke-linejoin="round"/><path d="M97 29L108 120H169Z" fill="#b57839"/><path d="M57 81H94M44 99H99M72 61H94M65 120V100H85V120" fill="none" stroke="#775134" stroke-width="3"/><path d="M62 120V102A12 12 0 0 1 86 102V120" fill="#405959" stroke="#775134" stroke-width="3"/><path d="M185 123V70" stroke="#775134" stroke-width="4"/><path d="M184 73Q168 47 158 65M184 73Q180 42 195 45M184 73Q203 49 213 65M184 73Q168 64 159 84M184 73Q207 65 212 83" fill="none" stroke="#4b7851" stroke-width="7" stroke-linecap="round"/><path d="M96 35L107 41L101 47" fill="none" stroke="#ffe0a2" stroke-width="3"/>`}
  </svg>`;
}

function FindArt({ find, className = '' }) {
  if (!find) return null;
  let drawing;
  switch (find.id) {
    case 'sock': drawing = html`<path d="M93 38H143V113L161 138Q174 162 150 178Q126 189 111 169L75 130Q67 120 76 107L93 84Z" fill="#d6634a"/><path d="M92 42H142V64H92Z" fill="#ffdf8a"/><path d="M93 83H142M84 105H142M97 143L132 117" stroke="#ffdf8a" stroke-width="12"/>`; break;
    case 'spoon': drawing = html`<path d="M107 111L104 178Q104 192 115 192Q126 192 125 178L122 111" fill="#6b9299"/><ellipse cx="114" cy="68" rx="35" ry="48" fill="#9fc0c2"/><ellipse cx="109" cy="62" rx="24" ry="35" fill="#d9eded"/>`; break;
    case 'teddy': drawing = html`<circle cx="70" cy="48" r="24" fill="#b98051"/><circle cx="151" cy="48" r="24" fill="#b98051"/><ellipse cx="111" cy="139" rx="51" ry="56" fill="#b98051"/><ellipse cx="110" cy="70" rx="51" ry="44" fill="#cc9b64"/><ellipse cx="110" cy="85" rx="25" ry="18" fill="#f2d5a5"/><ellipse cx="110" cy="77" rx="8" ry="5" fill="#49392f"/><circle cx="91" cy="64" r="4"/><circle cx="130" cy="64" r="4"/><ellipse cx="111" cy="145" rx="29" ry="35" fill="#f2d5a5"/><ellipse cx="59" cy="126" rx="18" ry="33" transform="rotate(28 59 126)" fill="#b98051"/><ellipse cx="162" cy="126" rx="18" ry="33" transform="rotate(-28 162 126)" fill="#b98051"/><ellipse cx="76" cy="186" rx="26" ry="17" fill="#cc9b64"/><ellipse cx="147" cy="186" rx="26" ry="17" fill="#cc9b64"/>`; break;
    case 'hat': drawing = html`<path d="M55 124V100A57 57 0 0 1 169 100V124" fill="#46796f"/><path d="M51 124H174L192 145Q167 157 128 147H54Z" fill="#e8b44b"/><path d="M111 47Q98 78 107 123" fill="none" stroke="#2d5b55" stroke-width="5"/><circle cx="112" cy="45" r="8" fill="#e8b44b"/>`; break;
    case 'cushion': drawing = html`<path d="M44 58Q110 69 175 56Q165 112 177 169Q112 159 43 171Q54 111 44 58Z" fill="#daa6a2"/><path d="M57 71Q111 81 162 69Q152 115 164 156Q107 147 56 159Q66 112 57 71Z" fill="none" stroke="#7c5566" stroke-width="4" stroke-dasharray="6 7"/><path d="M89 111L111 88L134 111L111 135Z" fill="#f9e3b2"/>`; break;
    case 'towel': drawing = html`<path d="M63 40H152V181H63Z" fill="#62a2ae"/><path d="M63 57H152M63 162H152" stroke="#f6dea4" stroke-width="13"/><path d="M72 181V193M87 181V193M101 181V193M116 181V193M130 181V193M145 181V193" stroke="#62a2ae" stroke-width="5"/>`; break;
    case 'shoe': drawing = html`<path d="M45 138L52 76L89 92L113 72L134 109L177 133Q193 138 185 157H48Z" fill="#567f87"/><path d="M47 151H187V167H43Z" fill="#faf1d3"/><path d="M109 95L136 111M103 106L141 124M100 121L131 135" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M57 85L64 129" stroke="#314b59" stroke-width="6"/>`; break;
    case 'ball': drawing = html`<circle cx="110" cy="111" r="73" fill="#f8eaca"/><path d="M94 84L126 82L142 108L122 134L91 126L79 102Z" fill="#456258"/><path d="M94 84L81 48M126 82L145 48M142 108L180 108M122 134L142 173M91 126L66 165M79 102L43 94" stroke="#456258" stroke-width="5"/><path d="M64 54L81 48L78 69M145 48L165 62L145 69M180 108L180 134L164 124M142 173L114 183L121 160M66 165L48 143L70 145M43 94L52 71L62 92" fill="#456258"/>`; break;
    case 'toy': drawing = html`<path d="M49 58H91Q76 34 100 30Q127 29 112 58H164V99Q192 84 193 108Q194 134 164 120V169H120Q136 196 111 198Q87 196 99 169H49V126Q21 144 20 117Q20 91 49 105Z" fill="#d99446"/><path d="M59 68H88M137 151H154V129" stroke="#f7d99d" stroke-width="5" stroke-linecap="round"/>`; break;
    case 'book': drawing = html`<path d="M57 42H162V178H60Q42 178 42 164V57Q42 42 57 42Z" fill="#bb554c"/><path d="M57 48V162M59 162H162V179H59Q43 179 43 169Q43 162 59 162Z" fill="#f5e1b5"/><path d="M82 97L107 72L131 97L107 122Z" fill="#f4c864"/><path d="M65 166H154M65 172H154" stroke="#ceba93" stroke-width="2"/>`; break;
    case 'scarf': drawing = html`<path d="M52 59Q109 39 166 62L150 104L125 95L127 176L84 178L81 96L65 103Z" fill="#bd615c"/><path d="M55 68L83 81M132 70L160 82M86 113H125M86 143H126" stroke="#eed68e" stroke-width="12"/><path d="M87 177V191M99 177V191M112 177V191M125 177V191" stroke="#bd615c" stroke-width="5"/>`; break;
    default: drawing = html`<path d="M61 35H133L162 64V184H61Z" fill="#fff8e6"/><path d="M133 35V64H162" fill="#c6d6c6"/><path d="M88 115L108 94L128 115L108 136Z" fill="#e1b45c"/>`;
  }
  return html`<svg class=${`pg-hunt-find-art ${className}`} viewBox="0 0 220 220" role="img" aria-label=${find.name}><circle cx="110" cy="110" r="103" fill="#f7e5b7"/><g stroke="#644a3c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${drawing}</g></svg>`;
}

function Check({ success = true }) {
  return html`<svg class="pg-hunt-check-art" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27" fill=${success ? '#2e6754' : '#e4cb98'} />${success ? html`<path d="M16 30L26 40L45 20" fill="none" stroke="#fff3d4" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` : html`<path d="M22 18H38M22 42H38M24 19Q24 28 30 30Q36 32 36 41M36 19Q36 28 30 30Q24 32 24 41" fill="none" stroke="#7b634a" stroke-width="3"/>`}</svg>`;
}

function MimeArt() {
  return html`<svg viewBox="0 0 80 70" role="img" aria-label="Mime the object"><circle cx="40" cy="16" r="10" fill="#f1d49b" stroke="#3e5e58" stroke-width="3"/><path d="M40 28V49M40 32L23 38L13 24M40 32L57 38L67 24M40 49L26 65M40 49L54 65" fill="none" stroke="#3e5e58" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M25 14L19 9M57 14L63 9M7 39L3 41M73 39L77 41" stroke="#c08739" stroke-width="3" stroke-linecap="round"/></svg>`;
}

function HomeCard({ row, view, setup = false, compact = false, page = 0 }) {
  const who = byId(view);
  const pageSize = compact ? 2 : row.members.length > 24 ? 8 : 24;
  const pageCount = Math.max(1, Math.ceil(row.members.length / pageSize));
  const currentPage = page % pageCount;
  const members = row.members.slice(currentPage * pageSize, (currentPage + 1) * pageSize);
  return html`<section class=${`pg-hunt-home-card${row.found ? ' pg-hunt-is-found' : ''}`} data-hunt-team=${row.id} aria-label=${`${row.name}${row.found ? ', found' : ''}`}>
    <${HomeArt} home=${row.id}/><div class="pg-hunt-team-state">${(setup || compact || row.members.length > 24) && html`<span aria-label=${`${row.members.length} players`}>${row.members.length} <span aria-hidden="true">👤</span></span>`}${!setup && html`<${Check} success=${row.found}/>`}</div>
    <div class="pg-hunt-players">${members.map(id => html`<${Person} key=${id} p=${who(id)}/>`)}${!row.members.length && html`<span class="pg-hunt-empty" aria-label="No players in this home">—</span>`}</div>
    ${pageCount > 1 && html`<div class="pg-hunt-member-page" aria-label=${`Home members page ${currentPage + 1} of ${pageCount}`}>${currentPage + 1} / ${pageCount}</div>`}
  </section>`;
}

export function HuntTV({ view }) {
  const s = view.scene, setup = s.phase === 'setup', end = s.phase === 'roundEnd';
  const [, tick] = useState(0);
  useEffect(() => {
    if (s.paused) return;
    let timer;
    const schedule = () => {
      const elapsed = Math.max(0, s.durationMs - Math.max(0, s.endsAt - serverNow()));
      timer = setTimeout(() => { tick(value => value + 1); schedule(); }, 4000 - elapsed % 4000 + 10);
    };
    schedule();
    return () => clearTimeout(timer);
  }, [s.endsAt, s.durationMs, s.paused]);
  const elapsed = s.paused ? s.durationMs - s.remainingMs : s.durationMs - Math.max(0, s.endsAt - serverNow());
  const page = Math.floor(Math.max(0, elapsed) / 4000);
  const compact = s.homes.length > 2;
  const together = s.outcome?.all ?? s.outcome?.both;
  const togetherLabel = s.occupied === 2 ? 'Both homes found it!' : 'All homes found it!';
  return html`<div class=${`pg-hunt-tv pg-hunt-${s.phase}${compact ? ' pg-hunt-many-homes' : ''}`} data-hunt-phase=${s.phase}>
    <div class="pg-hunt-scene-heading" aria-live="polite">${setup ? html`<span class="pg-hunt-setup-symbols" aria-label="Choose your home on your phone">📱 <span aria-hidden="true">→</span> 🏡</span><p>Choose your home</p>` : html`<div class="pg-hunt-find-medallion"><${FindArt} find=${s.find}/></div><p>${end ? (together ? togetherLabel : s.outcome?.any ? 'A treasure found!' : 'Try the next treasure') : 'Find it or mime it'}</p>`}</div>
    <div class="pg-hunt-households">${s.homes.map(row => html`<${HomeCard} key=${row.id} row=${row} view=${view} setup=${setup} compact=${compact} page=${page}/>`)}<span class="pg-hunt-link" aria-hidden="true">${end && together ? '★' : '⋯'}</span></div>
    ${setup ? html`<div class="pg-hunt-shared-note"><span aria-hidden="true">👪 + 👪</span><span>Same home? Choose the same picture. A video call is optional.</span></div>` : html`<div class="pg-hunt-shared-note"><span aria-hidden="true">${end ? (together ? '⭐ + ⭐' : '✨') : '👀 → 👪 → ✓'}</span><span>${end ? (together ? '+150 each in every ready home' : s.outcome?.any ? '+100 each in every ready home' : 'No points this time') : 'Stay nearby. Show your find, then one person taps ✓ for your home.'}</span></div>`}
  </div>`;
}

export function HuntPhone({ view, send }) {
  const u = ui();
  const s = view.scene, setup = s.phase === 'setup', end = s.phase === 'roundEnd';
  const myHome = s.homes.find(home => home.id === s.home);
  const myAward = s.outcome?.awards?.find(award => award.id === view.me?.id);
  if (setup) return html`<div class="pg-hunt-phone pg-hunt-phone-setup" data-hunt-phase="setup"><div class="pg-hunt-phone-symbols" aria-hidden="true">📱 → 🏡</div><p>${u ? u.pgHuntTapHome : 'Tap your home'}</p><div class="pg-hunt-home-select">${s.homes.map(home => html`<button key=${home.id} class=${s.home === home.id ? 'pg-hunt-home-chosen' : ''} data-hunt-home=${home.id} aria-label=${`Choose ${home.name}`} aria-pressed=${s.home === home.id} disabled=${s.paused} onClick=${() => send({ action: 'home', home: home.id })}><${HomeArt} home=${home.id}/><span class="pg-hunt-choice-indicator" aria-hidden="true">${s.home === home.id ? '✓' : '○'}</span></button>`)}</div><p class="pg-hunt-phone-note">${u ? u.pgHuntSamePicture : 'Your household picks the same picture.'}</p>${s.home && html`<div class="pg-hunt-selected-team" role="status"><span aria-hidden="true">✓</span> ${myHome?.members.length ?? 1} <span aria-label="people in your home">👤</span></div>`}</div>`;
  if (end) return html`<div class="pg-hunt-phone pg-hunt-phone-end" data-hunt-phase="roundEnd"><${FindArt} find=${s.find}/><div class="pg-hunt-phone-result" role="status"><span aria-hidden="true">${myAward ? '⭐' : '✨'}</span><strong>${myAward ? `+${myAward.points}` : (u ? u.pgHuntNextTreasure : 'Next treasure!')}</strong></div><div class="pg-hunt-phone-team-results">${s.homes.filter(home => home.members.length).map(home => html`<div key=${home.id}><${HomeArt} home=${home.id} small/><${Check} success=${home.found}/></div>`)}</div></div>`;
  return html`<div class="pg-hunt-phone pg-hunt-phone-active" data-hunt-phase="hunt"><${FindArt} find=${s.find}/>${myHome ? html`<div class="pg-hunt-your-home"><${HomeArt} home=${myHome.id} small/>${s.found ? html`<${Check}/><span>${u ? u.pgHuntReady : 'Ready!'}</span>` : html`<span aria-hidden="true">→ 👪 → ✓</span>`}</div>${s.found ? html`<div class="pg-hunt-phone-ready" role="status"><span aria-hidden="true">✓</span><p>${u ? u.pgHuntHomeReady : 'Your home is ready.'}</p></div>` : html`<div class="pg-hunt-actions"><button class="pg-hunt-found-button" data-hunt-action="found" aria-label="We found it and showed our home" disabled=${s.paused} onClick=${() => send({ action: 'found', method: 'found' })}><${Check}/><span>${u ? u.pgHuntFoundIt : 'Found it'}</span></button><button class="pg-hunt-mime-button" data-hunt-action="mime" aria-label="We mimed it for our home" disabled=${s.paused} onClick=${() => send({ action: 'found', method: 'mime' })}><${MimeArt}/><span>${u ? u.pgHuntMimeIt : 'Mime it'}</span></button></div><p class="pg-hunt-phone-note">${u ? u.pgHuntStayNearby : 'Stay nearby. Show it or act it out, then tap.'}</p>`}` : html`<div class="pg-hunt-no-home" role="status"><span aria-hidden="true">🏡 ⏳</span><p>${u ? u.pgHuntPickBeforeNext : 'Pick your home before the next treasure.'}</p></div>`}</div>`;
}

export function HuntDemo({ phone = false }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setStep(value => (value + 1) % 3), 1800);
    return () => clearInterval(timer);
  }, []);
  return html`<div class=${`pg-hunt-demo pg-hunt-demo-step-${step}${phone ? ' pg-hunt-demo-phone' : ''}`} aria-label="Choose a home, find a sock, show it and tap the check mark">
    <div class="pg-hunt-demo-home"><${HomeArt} home="cabin"/></div><div class="pg-hunt-demo-find"><${FindArt} find=${{ id: 'sock', name: 'Sock' }}/></div><div class="pg-hunt-demo-home"><${HomeArt} home="pyramid"/></div>
    <div class="pg-hunt-demo-trail" aria-hidden="true">${step === 0 ? '📱 → 🏡' : step === 1 ? '🧦 → 👪' : '✓ ⭐ ✓'}</div>
  </div>`;
}
