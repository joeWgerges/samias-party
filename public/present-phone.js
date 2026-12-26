import { html, useLayoutEffect, useState, useEffect } from '/vendor/preact.js';
import { byId, Knit, list, serverNow } from '/shared.js';
import { PresentTimer, REWARDS, REACTIONS } from '/present-shared.js';

function Reactions({ view, send }) {
  const last = [...view.scene.reactions].reverse().find((r) => r.id === view.me.id);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const delay = last && last.at + 1200 - serverNow();
    setBusy(delay > 0);
    if (delay > 0) {
      const timer = setTimeout(() => setBusy(false), delay);
      return () => clearTimeout(timer);
    }
  }, [last?.at]);
  return html`<section class="gift-cheers"><p aria-live="polite">${busy && last ? REACTIONS[last.kind].icon + ' Sent to the TV!' : 'Send a reaction to the TV'}</p>
    <div>${Object.entries(REACTIONS).map(([kind, { icon, label }]) => html`
      <button key=${kind} aria-label=${label} disabled=${busy} onClick=${() => send({ t: 'presentReact', kind, sceneId: view.sceneId })}>
        <span aria-hidden="true">${icon}</span>${label}
      </button>`)}</div>
  </section>`;
}

function GiftStrip({ s }) {
  return html`<div class="gift-strip" aria-label=${`${s.remaining} presents left`}>
    ${s.opened.map((gift) => html`<span key=${gift} class="gift-open"><span aria-label=${REWARDS[gift].label}>${REWARDS[gift].icon}</span><small>${REWARDS[gift].gain}</small></span>`)}
    ${['#B0293B','#256143','#325D90','#9B3156','#29675F'].slice(s.opened.length).map((color) => html`<${Knit} key=${color} name="gift" color=${color} />`)}
  </div>`;
}

function GiftResults({ view }) {
  const { ranking, awards } = view.scene;
  const me = ranking.find((r) => r.id === view.me.id);
  const who = byId(view);
  return html`<main class="screen gift-phone gift-finish">
    <p class="kicker">One More Present</p>
    <h1>${me ? `+${me.points} points` : 'Family awards'}</h1>
    ${me && html`<p>Best round · ${me.best} points</p>`}
    <ul class="patch">${awards.map(({ title, ids }, i) => html`
      <li key=${title}><span aria-hidden="true">${['👑','🦁','🧠','🪨','🍀'][i]}</span>
        <div><strong>${title}</strong><p>${ranking.length > 24 && ids.length > 6 ? `${ids.includes(view.me.id) ? 'You and ' + (ids.length - 1) + ' others' : ids.length + ' players'} share this award` : ids.length ? list(ids.map((id) => id === view.me.id ? 'You' : who(id).name)) : 'Nobody this time'}</p></div>
      </li>`)}</ul>
  </main>`;
}

function Status({ s, row }) {
  if (!row) return s.round === s.rounds ? 'Join us for the next game.' : 'You’ll join in next round.';
  if (s.phase === 'roundEnd') return `Game total · ${row.points} points`;
  if (row.status === 'safe') return s.phase === 'reveal' && s.riskers.includes(row.id)
    ? 'All four good gifts! Your points are safe.' : 'Your points are safe this round.';
  if (s.phase === 'reveal') {
    const gift = REWARDS[s.gift];
    return row.status === 'coal' ? 'Coal! Your earlier points are safe.' : `${gift.icon} ${gift.label} · ${gift.gain}`;
  }
  if (s.phase === 'countdown') return 'Here comes the next present…';
  if (s.pick) return s.pick === 'keep' ? 'Keep locked in. Waiting for the family.' : 'Risk locked in. Waiting for the family.';
  return `1 in ${s.remaining} hides coal · ${Math.round(100 / s.remaining)}% risk`;
}

export function PresentPhone({ view, send }) {
  const s = view.scene;
  useLayoutEffect(() => { window.scrollTo(0, 0); }, [s.round, s.phase]);
  if (s.phase === 'results') return html`<${GiftResults} view=${view} />`;
  const row = s.rows.find((r) => r.id === view.me.id);
  const active = row?.status === 'active';
  const choose = s.phase === 'choose' && active;
  const pick = (choice) => send({ t: 'presentPick', sceneId: view.sceneId, choice });
  const label = !row ? 'Watching this round' : row.status === 'safe' ? 'Safely banked' : row.status === 'coal' ? 'Coal this round' : 'In your bag';
  return html`<main class=${`screen gift-phone gift-${s.phase}`}>
    <header><div><p class="kicker">Round ${s.round} of ${s.rounds}${s.paused && ' · Paused'}</p><h1>One More Present</h1></div>
      ${s.phase !== 'reveal' && html`<${PresentTimer} s=${s} />`}</header>
    <section class="patch gift-bag" aria-live="polite">
      <b>${label}</b>
      <strong>${!row ? '🎄' : active ? s.amount : row.bank}${row && html`<small> points</small>`}</strong>
      <${GiftStrip} s=${s} />
      <p><${Status} s=${s} row=${row} /></p>
    </section>
    ${choose && html`<section class="gift-options">
      <button class="gift-keep" aria-pressed=${s.pick === 'keep'} disabled=${!!s.pick} onClick=${() => pick('keep')}>
        <${Knit} name="mitten" color="#FFF1D1" /><span><strong>Keep my points</strong><small>Save ${s.amount} and sit out this round</small></span></button>
      <button class="gift-risk" aria-pressed=${s.pick === 'risk'} disabled=${!!s.pick} onClick=${() => pick('risk')}>
        <${Knit} name="gift" color="#FFF1D1" /><span><strong>One more present</strong><small>Risk ${s.amount} for a bigger prize</small></span></button>
      <p>${s.pick ? 'Your choice stays secret until the countdown.' : 'If time runs out, you keep your points.'}</p>
    </section>`}
    ${s.canReact && html`<${Reactions} view=${view} send=${send} />`}
    ${!choose && !s.canReact && row && html`<p class="gift-watch">${s.phase === 'roundEnd' ? 'Watch the TV for the scores.' : 'Watch the TV with the family!'}</p>`}
  </main>`;
}
