import { html, useEffect, useState } from '/vendor/preact.js';
import { Person, byId, serverNow } from '/shared.js';
import { FACTORY_PARTS, FACTORY_CHOICES, FACTORY_LABELS, factoryChoices } from '/picture-factory-data.js';

const EMOJI = { head: '🙂', outfit: '👕', feet: '👟' };
const LABEL = (part, id) => FACTORY_CHOICES[part]?.find(choice => choice.id === id)?.label ?? 'Mystery';
const viewBoxes = { head: '0 1 120 67', outfit: '4 63 112 77', feet: '7 133 106 54' };
const trim = '#352b36';

function useScenePage(s, sceneId, pages, cycle = false) {
  const [page, setPage] = useState(0);
  useEffect(() => {
    const sync = () => {
      const remaining = s.paused ? s.remainingMs : Math.max(0, (s.endsAt ?? serverNow()) - serverNow());
      const elapsed = Math.max(0, (s.durationMs ?? 10_000) - (remaining ?? 0));
      const step = Math.floor(elapsed / (cycle ? 4_000 : (s.durationMs ?? 10_000) / Math.max(1, pages)));
      setPage(pages > 1 ? cycle ? step % pages : Math.min(pages - 1, step) : 0);
    };
    sync();
    if (pages <= 1 || s.paused) return;
    const timer = setInterval(sync, 200);
    return () => clearInterval(timer);
  }, [sceneId, pages, cycle, s.paused, s.endsAt, s.remainingMs, s.durationMs]);
  return Math.min(Math.max(0, pages - 1), page);
}
function Pages({ page, pages }) {
  return pages > 1 ? html`<div class="pg-factory-pages" aria-label=${`Page ${page + 1} of ${pages}`} data-factory-page=${page + 1}>${Array.from({ length: pages }, (_, i) => html`<i key=${i} class=${page === i ? 'pg-factory-filled' : ''}/>` )}</div>` : null;
}
function Head({ value }) {
  const eyes = html`<g fill=${trim}><circle cx="49" cy="37" r="3"/><circle cx="71" cy="37" r="3"/></g><path d="M50 47Q60 55 70 47" fill="none"/>`;
  if (value === 'frog') return html`<g stroke=${trim} stroke-width="2.4" stroke-linecap="round"><ellipse cx="60" cy="43" rx="29" ry="21" fill="#8ac85d"/><circle cx="44" cy="24" r="11" fill="#8ac85d"/><circle cx="76" cy="24" r="11" fill="#8ac85d"/><g fill="#fff9e7"><circle cx="44" cy="24" r="7"/><circle cx="76" cy="24" r="7"/></g><g fill=${trim}><circle cx="45" cy="25" r="3"/><circle cx="75" cy="25" r="3"/></g><path d="M42 43Q60 61 78 43" fill="none"/><circle cx="36" cy="43" r="3" fill="#efb995" stroke="none"/><circle cx="84" cy="43" r="3" fill="#efb995" stroke="none"/></g>`;
  if (value === 'cat') return html`<g stroke=${trim} stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M34 33L33 13L50 24Q60 20 70 24L87 13L86 33Q94 61 60 63Q26 61 34 33Z" fill="#efb97d"/><path d="M38 22L40 31L46 27M82 22L80 31L74 27" fill="#ec8e90" stroke="none"/>${eyes}<path d="M57 42L63 42L60 46Z" fill="#e5868b"/><path d="M25 42L41 44M27 51L42 48M79 44L95 42M78 48L93 51"/></g>`;
  if (value === 'lion') return html`<g stroke=${trim} stroke-width="2.3" stroke-linecap="round">${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return html`<circle key=${i} cx=${60 + Math.cos(a) * 24} cy=${39 + Math.sin(a) * 22} r="11" fill="#c97741"/>`; })}<ellipse cx="60" cy="39" rx="23" ry="22" fill="#f2cf66"/><g fill="#f5d490"><circle cx="38" cy="28" r="7"/><circle cx="82" cy="28" r="7"/></g>${eyes}<ellipse cx="60" cy="47" rx="12" ry="7" fill="#fff1cd" stroke="none"/><path d="M56 42L64 42L60 47Z" fill=${trim}/><path d="M60 47V51M53 51Q60 55 67 51" fill="none"/></g>`;
  if (value === 'robot') return html`<g stroke=${trim} stroke-width="2.4" stroke-linejoin="round"><path d="M60 19V9"/><circle cx="60" cy="7" r="4" fill="#ee8790"/><rect x="28" y="33" width="9" height="18" rx="4" fill="#e4ae53"/><rect x="83" y="33" width="9" height="18" rx="4" fill="#e4ae53"/><rect x="34" y="20" width="52" height="44" rx="12" fill="#8cc2d0"/><rect x="42" y="31" width="36" height="12" rx="5" fill="#2e5966"/><g fill="#eaf9bf" stroke="none"><circle cx="49" cy="37" r="3"/><circle cx="71" cy="37" r="3"/></g><rect x="46" y="50" width="28" height="7" rx="2" fill="#fff7de"/><path d="M53 50V57M60 50V57M67 50V57"/></g>`;
  if (value === 'santa') return html`<g stroke=${trim} stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"><path d="M34 34Q25 67 60 68Q95 67 86 34" fill="#fff9e8"/><ellipse cx="60" cy="37" rx="24" ry="20" fill="#edba99"/><path d="M34 28Q38 3 65 6Q78 5 88 17L81 23Q68 17 64 19L80 29Z" fill="#b82f46"/><path d="M34 27Q60 19 84 28L85 33Q60 28 34 33Z" fill="#fff9e8"/><circle cx="88" cy="18" r="7" fill="#fff9e8"/><g fill=${trim} stroke="none"><circle cx="49" cy="37" r="2.5"/><circle cx="71" cy="37" r="2.5"/></g><path d="M39 45Q48 37 60 45Q72 37 81 45Q80 66 60 65Q40 66 39 45Z" fill="#fff9e8"/><circle cx="60" cy="43" r="6" fill="#de9189"/><path d="M55 54Q60 59 65 54" fill="none"/></g>`;
  if (value === 'duck') return html`<g stroke=${trim} stroke-width="2.4" stroke-linejoin="round"><path d="M43 19Q41 9 52 16Q58 5 64 17Q76 8 76 21" fill="#efd163"/><ellipse cx="60" cy="39" rx="26" ry="25" fill="#efd163"/><g fill=${trim}><circle cx="49" cy="32" r="3"/><circle cx="71" cy="32" r="3"/></g><path d="M39 42Q60 32 81 42L86 49Q60 62 34 49Z" fill="#e7984c"/><path d="M38 47Q60 52 82 47" fill="none"/></g>`;
  return html`<g fill="#e5d7c5" stroke="#9d8d85" stroke-width="2" stroke-dasharray="4 4"><circle cx="60" cy="39" r="25"/><path d="M50 35Q51 26 60 27Q72 27 70 37Q67 41 60 43V48" fill="none"/><circle cx="60" cy="55" r="1"/></g>`;
}
function Outfit({ value }) {
  const limbs = html`<path d="M37 78L23 109M83 78L97 109" stroke=${trim} stroke-width="12" stroke-linecap="round"/><g fill="#ecc4a4" stroke=${trim} stroke-width="2"><circle cx="21" cy="113" r="7"/><circle cx="99" cy="113" r="7"/></g>`;
  if (value === 'astronaut') return html`<g stroke=${trim} stroke-width="2.3" stroke-linejoin="round">${limbs}<path d="M38 68H82L91 126L78 139H42L29 126Z" fill="#d5e7e5"/><path d="M38 69L27 102L36 107L49 78M82 69L93 102L84 107L71 78" fill="#d5e7e5"/><rect x="45" y="85" width="30" height="25" rx="5" fill="#7eabbd"/><circle cx="53" cy="93" r="3" fill="#edbb57"/><path d="M61 94H68M51 102H68"/><path d="M41 118H79M50 127V139M70 127V139"/><rect x="78" y="79" width="7" height="13" fill="#d96965"/></g>`;
  if (value === 'tutu') return html`<g stroke=${trim} stroke-width="2.3" stroke-linejoin="round">${limbs}<path d="M39 69Q60 82 81 69L75 105H45Z" fill="#d891ac"/><path d="M45 99L22 125Q60 147 98 125L75 99Z" fill="#efb2c9"/><path d="M49 105L42 133M60 105V138M71 105L78 133" stroke="#c37e9e"/><path d="M52 73Q60 85 68 73" fill="none"/><path d="M56 91L60 86L64 91L60 95Z" fill="#f5dc82" stroke-width="1"/></g>`;
  if (value === 'chef') return html`<g stroke=${trim} stroke-width="2.3" stroke-linejoin="round">${limbs}<path d="M37 69H83L94 106L81 110L79 139H41L39 110L26 106Z" fill="#fff9e9"/><path d="M48 69L60 83L72 69M60 83V139" fill="none"/><path d="M50 68L60 79L70 68L67 93L60 85L53 93Z" fill="#bd4651"/><g fill=${trim} stroke="none"><circle cx="49" cy="102" r="2.5"/><circle cx="70" cy="102" r="2.5"/><circle cx="49" cy="117" r="2.5"/><circle cx="70" cy="117" r="2.5"/></g><path d="M38 128H81"/><path d="M30 98L38 102M83 101L91 97"/></g>`;
  if (value === 'hero') return html`<g stroke=${trim} stroke-width="2.3" stroke-linejoin="round"><path d="M39 66L16 139L60 126L104 139L81 66Z" fill="#be4653"/>${limbs}<path d="M40 69H80L78 138H42Z" fill="#e2ba51"/><path d="M42 116H78V125H42Z" fill="#28566b"/><path d="M58 77L48 96H60L55 110L73 88H61L67 77Z" fill="#fdf5db"/><path d="M54 120H66" stroke="#f3d37a" stroke-width="5"/></g>`;
  if (value === 'pineapple') return html`<g stroke=${trim} stroke-width="2.3" stroke-linejoin="round">${limbs}<path d="M41 75L33 65L52 69L60 61L68 69L87 65L79 75Z" fill="#68a55f"/><path d="M42 75Q26 84 31 120Q34 140 60 140Q86 140 89 120Q94 84 78 75Z" fill="#efc45a"/><path d="M36 88L79 132M45 77L87 119M32 108L62 138M84 88L41 132M75 77L33 119M88 108L58 138" stroke="#c6973e" stroke-width="1.7"/></g>`;
  if (value === 'pajamas') return html`<g stroke=${trim} stroke-width="2.3" stroke-linejoin="round">${limbs}<path d="M38 69H82L93 103L81 109L78 139H65L60 127L55 139H42L39 109L27 103Z" fill="#ac9bcc"/><path d="M43 77H77M40 88H80M40 100H80M42 111H78M43 123H55M65 123H77M44 134H53M67 134H76" stroke="#f2e7d2" stroke-width="5"/><path d="M60 72V127M50 69L60 81L70 69" fill="none"/><path d="M74 89A7 7 0 1 1 67 82A6 6 0 0 0 74 89Z" fill="#f3d374" stroke-width="1"/></g>`;
  return html`<g stroke="#9d8d85" fill="#e5d7c5" stroke-width="2" stroke-dasharray="4 4"><path d="M38 69H82L94 101L80 110L77 139H43L40 110L26 101Z"/><path d="M52 96L60 91L68 96L60 103Z" fill="none"/></g>`;
}
function Feet({ value }) {
  if (value === 'rollers') return html`<g stroke=${trim} stroke-width="2.3" stroke-linejoin="round">${[34, 68].map(x => html`<g key=${x}><path d=${`M${x} 137H${x + 17}V154Q${x + 29} 153 ${x + 29} 165H${x - 3}Z`} fill="#9f84bc"/><path d=${`M${x + 7} 145H${x + 16}M${x + 7} 151H${x + 16}`} stroke="#fff1d2"/><path d=${`M${x - 3} 165H${x + 29}`} stroke-width="4"/><circle cx=${x + 3} cy="174" r="5" fill="#edb455"/><circle cx=${x + 23} cy="174" r="5" fill="#edb455"/></g>`)}</g>`;
  if (value === 'flippers') return html`<g stroke=${trim} stroke-width="2.3" stroke-linejoin="round">${[35, 69].map(x => html`<g key=${x}><path d=${`M${x} 138H${x + 16}L${x + 28} 174Q${x + 10} 183 ${x - 10} 174Z`} fill="#77b09b"/><path d=${`M${x + 7} 151L${x + 7} 174M${x + 3} 151L${x - 4} 174M${x + 11} 151L${x + 20} 173`} stroke="#3e7d70" stroke-width="1.7"/></g>`)}</g>`;
  if (value === 'rockets') return html`<g stroke=${trim} stroke-width="2.3" stroke-linejoin="round">${[36, 70].map(x => html`<g key=${x}><path d=${`M${x} 138H${x + 17}L${x + 20} 166H${x - 3}Z`} fill="#8fb8c8"/><rect x=${x - 3} y="158" width="23" height="8" rx="3" fill="#e7dbb2"/><path d=${`M${x} 168L${x + 3} 181L${x + 8} 174L${x + 13} 184L${x + 17} 168`} fill="#edaf4b"/><path d=${`M${x + 5} 168L${x + 8} 176L${x + 12} 168`} fill="#f8e394" stroke="none"/></g>`)}</g>`;
  if (value === 'socks') return html`<g stroke=${trim} stroke-width="2.3" stroke-linejoin="round">${[35, 69].map(x => html`<g key=${x}><path d=${`M${x} 137H${x + 17}V158Q${x + 31} 158 ${x + 28} 171Q${x + 8} 179 ${x - 1} 169Z`} fill="#c76780"/><path d=${`M${x} 143H${x + 17}`} stroke="#f5e4bd" stroke-width="5"/><g fill="#f6df92" stroke="none"><circle cx=${x + 7} cy="153" r="3"/><circle cx=${x + 12} cy="166" r="3"/><circle cx=${x + 24} cy="165" r="2.5"/></g></g>`)}</g>`;
  if (value === 'cowboy') return html`<g stroke=${trim} stroke-width="2.3" stroke-linejoin="round">${[34, 68].map(x => html`<g key=${x}><path d=${`M${x} 137L${x + 9} 141L${x + 18} 137V157L${x + 30} 166V173H${x - 2}Z`} fill="#b67a50"/><path d=${`M${x - 2} 173H${x + 30}M${x + 2} 147L${x + 9} 154L${x + 16} 147`} stroke="#f2c578"/><path d=${`M${x - 1} 174H${x + 6}V179H${x - 1}Z`} fill=${trim}/></g>`)}</g>`;
  if (value === 'bunnies') return html`<g stroke=${trim} stroke-width="2.1">${[43, 78].map(x => html`<g key=${x}><path d=${`M${x - 9} 141H${x + 6}V159H${x - 9}Z`} fill="#ecdcc5"/><ellipse cx=${x + 6} cy="154" rx="5" ry="15" fill="#fff9e8"/><ellipse cx=${x + 16} cy="155" rx="5" ry="14" fill="#fff9e8"/><path d=${`M${x + 6} 147V160M${x + 16} 149V161`} stroke="#df9cad" stroke-width="3"/><ellipse cx=${x + 3} cy="169" rx="18" ry="10" fill="#fff9e8"/><circle cx=${x + 12} cy="167" r="2" fill=${trim} stroke="none"/><circle cx=${x + 20} cy="171" r="2.5" fill="#df9cad" stroke="none"/></g>`)}</g>`;
  return html`<g fill="#e5d7c5" stroke="#9d8d85" stroke-width="2" stroke-dasharray="4 4"><path d="M35 138H52V160L61 167V176H32ZM69 138H86V160L95 167V176H66Z"/></g>`;
}
function Character({ character, part, choice, className = '' }) {
  const c = character ?? { [part]: choice };
  const label = character ? `${LABEL('head', c.head)}, ${LABEL('outfit', c.outfit)}, ${LABEL('feet', c.feet)}` : LABEL(part, choice);
  return html`<svg class=${`pg-factory-character ${className}`} viewBox=${part ? viewBoxes[part] : '0 0 120 190'} role="img" aria-label=${label}>
    ${!part && html`<ellipse cx="60" cy="183" rx="43" ry="5" fill="#342c3620"/>`}
    ${(!part || part === 'feet') && html`<${Feet} value=${c.feet}/>`}
    ${(!part || part === 'outfit') && html`<${Outfit} value=${c.outfit}/>`}
    ${(!part || part === 'head') && html`<${Head} value=${c.head}/>`}
  </svg>`;
}
function Progress({ view }) {
  const all = view.scene.progress ?? [];
  const pages = all.length > 24 ? Math.ceil(all.length / 12) : 1;
  const page = useScenePage(view.scene, view.sceneId, pages, true);
  const progress = pages > 1 ? all.slice(page * 12, page * 12 + 12) : all;
  return html`<div class="pg-factory-progress-board"><div class=${`pg-factory-progress ${all.length > 12 ? 'pg-factory-crowd' : ''}`} aria-label="Design progress">
    ${progress.map(({ id, count }) => html`<div class="pg-factory-maker" key=${id} data-factory-maker=${id}><${Person} p=${byId(view)(id)}/><span class="pg-factory-dots" aria-label=${`${count} of 3 chosen`}>${FACTORY_PARTS.map((part, i) => html`<i key=${part} class=${count > i ? 'pg-factory-filled' : ''}>${count > i ? '✓' : EMOJI[part]}</i>`)}</span></div>`)}
  </div><${Pages} page=${page} pages=${pages}/></div>`;
}
function Machine() {
  return html`<div class="pg-factory-machine" aria-hidden="true"><div class="pg-factory-chimney">✦</div><div class="pg-factory-machine-top"><span>❄</span><span>🎅</span><span>❄</span></div><div class="pg-factory-windows">${FACTORY_PARTS.map((part, i) => html`<div key=${part} style=${{ '--pg-factory-i': i }}><span>${EMOJI[part]}</span><b>?</b></div>`)}</div><div class="pg-factory-belt"><i/><i/><i/><i/><i/><i/><i/></div><div class="pg-factory-legs"><span/><span/></div></div>`;
}
function Parade({ view }) {
  const s = view.scene;
  const large = (s.characters?.length ?? 0) > 24;
  const all = large && s.phase === 'roundEnd' ? (s.characters ?? []).filter(character => s.winners?.includes(character.id)) : s.characters ?? [];
  const paged = s.phase === 'parade' || large;
  const pages = paged ? Math.max(1, Math.ceil(all.length / 6)) : 1;
  const offset = useScenePage(s, view.sceneId, pages, s.phase === 'vote');
  const characters = pages > 1 ? all.slice(offset * 6, offset * 6 + 6) : all;
  return html`<div class=${`pg-factory-parade pg-factory-${s.phase} ${characters?.length > 12 ? 'pg-factory-many' : ''}`} data-factory-phase=${s.phase}>
    <div class="pg-factory-spotlights" aria-hidden="true">✦ <span>${s.phase === 'roundEnd' ? '♥' : s.phase === 'vote' ? '♡' : '🎪'}</span> ✦</div>
    <div class="pg-factory-gallery" style=${{ '--pg-factory-n': characters?.length ?? 1, '--pg-factory-cols': Math.max(1, Math.min(characters?.length ?? 1, 6)) }}>
      ${(characters ?? []).map((character, i) => {
        const won = s.winners?.includes(character.id);
        return html`<article key=${character.id} class=${`pg-factory-card ${won ? 'pg-factory-winner' : ''} ${!character.complete ? 'pg-factory-unfinished' : ''}`} style=${{ '--pg-factory-i': i }} data-factory-character=${character.id}>
          <span class="pg-factory-badge">${s.phase === 'roundEnd' ? won ? '👑' : '✦' : (s.characters.indexOf(character) + 1)}</span>
          <${Character} character=${character}/>
          ${s.phase === 'roundEnd' && html`<div class="pg-factory-vote-total" aria-label=${`${s.counts?.[character.id] ?? 0} hearts`}>♥ ${s.counts?.[character.id] ?? 0}</div>`}
        </article>`;
      })}
    </div>
    ${s.phase === 'roundEnd' && html`<div class="pg-factory-earned" role="status">${Object.keys(s.gains ?? {}).length ? html`<span>♥ → ⭐ <b>+100</b></span>` : html`<span>🧩 → 🔄</span>`}</div>`}
    ${s.phase === 'vote' && html`<div class="pg-factory-voting-cue" aria-label="Choose your favourite on your phone">📱 ♡ <span>${s.voteCount ?? 0}/${s.roster?.length ?? view.players.length}</span></div>`}
    <${Pages} page=${offset} pages=${pages}/>
  </div>`;
}
export function FactoryTV({ view }) {
  if (view.scene.phase === 'design') return html`<div class="pg-factory-tv pg-factory-design" data-factory-phase="design"><${Machine}/><${Progress} view=${view}/></div>`;
  return html`<div class="pg-factory-tv"><${Parade} view=${view}/></div>`;
}
export function FactoryPhone({ view, send }) {
  const s = view.scene;
  const [votePage, setVotePage] = useState(0);
  useEffect(() => setVotePage(0), [view.sceneId]);
  const votePages = (s.characters?.length ?? 0) > 24 ? Math.ceil(s.characters.length / 6) : 1;
  const page = Math.min(votePages - 1, votePage);
  const voteCharacters = votePages > 1 ? s.characters.slice(page * 6, page * 6 + 6) : s.characters ?? [];

  if (s.phase === 'design') {
    if (!s.part) return html`<div class="pg-factory-phone pg-factory-done" data-factory-phase="waiting"><${Machine}/><div class="pg-factory-ready" role="status" aria-label="Your three choices are ready">✓ ✓ ✓</div><div class="pg-factory-look" aria-label="Watch the big screen">👀 📺</div></div>`;
    const part = s.part;
    return html`<div class="pg-factory-phone" data-factory-phase="design" data-factory-part=${part}>
      <div class="pg-factory-part-top" aria-label=${FACTORY_LABELS[part]}>${FACTORY_PARTS.map((item, i) => html`<span key=${item} class=${item === part ? 'pg-factory-active' : s.chosen?.[item] ? 'pg-factory-picked' : ''}>${s.chosen?.[item] ? '✓' : EMOJI[item]}</span>`)}</div>
      <div class="pg-factory-choose" role="group" aria-label=${FACTORY_LABELS[part]}>
        ${factoryChoices(part, s.mode).map(choice => html`<button key=${choice.id} type="button" class="pg-factory-choice" aria-label=${`Choose ${choice.label}`} data-factory-choice=${choice.id} onClick=${() => send({ part, choice: choice.id })}><${Character} part=${part} choice=${choice.id}/></button>`)}
      </div>
      <div class="pg-factory-secret" aria-label="Your choices stay secret">🤫 <span>＋</span> 🎁</div>
    </div>`;
  }
  if (s.phase === 'vote') return html`<div class="pg-factory-phone" data-factory-phase="vote"><div class="pg-factory-heart-cue" aria-label=${s.voted ? 'Your heart is sent' : 'Give a heart to your favourite'}>${s.voted ? '♥ ✓' : '♡ 👆'}</div><div class="pg-factory-vote-grid">
    ${voteCharacters.map(character => { const index = s.characters.indexOf(character); return html`<button type="button" key=${character.id} class=${`pg-factory-vote-card ${s.myVote === character.id ? 'pg-factory-selected' : ''}`} aria-label=${`Vote for character ${index + 1}`} aria-pressed=${s.myVote === character.id} disabled=${s.voted || !character.complete || s.paused} data-factory-vote=${character.id} onClick=${() => send({ choice: character.id })}><span class="pg-factory-badge">${index + 1}</span><${Character} character=${character}/><span class="pg-factory-vote-heart">${s.myVote === character.id ? '♥' : !character.complete ? '🧩' : '♡'}</span></button>`; })}
    </div>${votePages > 1 && html`<div class="pg-factory-vote-nav"><button type="button" aria-label="Previous characters" disabled=${page === 0} onClick=${() => setVotePage(page - 1)}>←</button><${Pages} page=${page} pages=${votePages}/><button type="button" aria-label="Next characters" disabled=${page === votePages - 1} onClick=${() => setVotePage(page + 1)}>→</button></div>`}</div>`;
  if (s.phase === 'roundEnd') {
    const myGain = s.gains?.[view.me?.id] ?? 0;
    const winners = (s.characters ?? []).filter(character => s.winners?.includes(character.id));
    return html`<div class="pg-factory-phone pg-factory-phone-reveal" data-factory-phase="roundEnd"><div class="pg-factory-phone-award" role="status" aria-label=${myGain ? `You earned ${myGain} points` : 'Round complete'}>${myGain ? html`<span>⭐ <b>+${myGain}</b></span>` : '♥'}</div><div class="pg-factory-phone-winners">${winners.length ? winners.map(character => html`<div key=${character.id} class="pg-factory-mini-winner"><span>👑</span><${Character} character=${character}/></div>`) : html`<${Machine}/>`}</div><div class="pg-factory-look" aria-label="Watch the big screen">👀 📺</div></div>`;
  }
  return html`<div class="pg-factory-phone pg-factory-phone-parade" data-factory-phase="parade"><${Parade} view=${view}/><div class="pg-factory-look" aria-label="Watch the parade on the big screen">👀 📺</div></div>`;
}
export function FactoryDemo() {
  const [step, setStep] = useState(0);
  const [variant, setVariant] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setStep(3); return; }
    const timer = setInterval(() => setStep(value => (value + 1) % 4), 1300);
    return () => clearInterval(timer);
  }, []);
  const examples = [
    { head: 'frog', outfit: 'tutu', feet: 'rockets' },
    { head: 'santa', outfit: 'pineapple', feet: 'rollers' },
    { head: 'robot', outfit: 'pajamas', feet: 'bunnies' },
  ];
  const character = Object.fromEntries(FACTORY_PARTS.map((part, index) => [part, step >= index ? examples[variant][part] : null]));
  return html`<button type="button" class="pg-factory-demo" aria-label="Try another silly character" onClick=${() => { setVariant(value => (value + 1) % examples.length); setStep(3); }}><div class="pg-factory-demo-hands" aria-hidden="true">${FACTORY_PARTS.map((part, index) => html`<span key=${part} class=${step >= index ? 'pg-factory-demo-lit' : ''}>${EMOJI[part]} <small>${step >= index ? '✓' : '?'}</small></span>`)}</div><div class="pg-factory-demo-character"><${Character} character=${character}/>${step === 3 && html`<span class="pg-factory-demo-love" aria-hidden="true">♥</span>`}</div></button>`;
}
