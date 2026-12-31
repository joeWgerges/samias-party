import { html, useLayoutEffect, useState, useEffect } from '/vendor/preact.js';
import { Knit, serverNow } from '/shared.js';
import { PresentTimer, REWARDS, REACTIONS } from '/present-shared.js';
import { ui, tList } from '/i18n.js';

const phoneById = (view) => {
  const u = ui();
  const m = new Map(view.players.map((p) => [p.id, p]));
  return (id) => m.get(id) ?? { id, name: u ? u.someoneLeft : 'Someone who left', color: '#4B5563', motif: 'star' };
};

function Reactions({ view, send }) {
  const u = ui();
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
  return html`<section class="gift-cheers"><p aria-live="polite">${busy && last ? `${REACTIONS[last.kind].icon} ${u ? u.presentSentTV : 'Sent to the TV!'}` : (u ? u.presentSendReaction : 'Send a reaction to the TV')}</p>
    <div>${Object.entries(REACTIONS).map(([kind, { icon, label }]) => {
      const locLabel = u?.presentReactions?.[kind] ?? label;
      return html`<button key=${kind} aria-label=${locLabel} disabled=${busy} onClick=${() => send({ t: 'presentReact', kind, sceneId: view.sceneId })}>
        <span aria-hidden="true">${icon}</span>${locLabel}
      </button>`;
    })}</div>
  </section>`;
}

function GiftStrip({ s }) {
  const u = ui();
  return html`<div class="gift-strip" aria-label=${u ? u.presentLeftAria(s.remaining) : `${s.remaining} presents left`}>
    ${s.opened.map((gift) => html`<span key=${gift} class="gift-open"><span aria-label=${u?.presentRewards?.[gift] ?? REWARDS[gift].label}>${REWARDS[gift].icon}</span><small>${REWARDS[gift].gain}</small></span>`)}
    ${['#B0293B', '#256143', '#325D90', '#9B3156', '#29675F'].slice(s.opened.length).map((color) => html`<${Knit} key=${color} name="gift" color=${color} />`)}
  </div>`;
}

function GiftResults({ view }) {
  const u = ui();
  const { ranking, awards } = view.scene;
  const me = ranking.find((r) => r.id === view.me.id);
  const who = phoneById(view);
  return html`<main class="screen gift-phone gift-finish">
    <p class="kicker">${u ? u.presentTitle : 'One More Present'}</p>
    <h1>${me ? (u ? u.gainPoints(me.points) : `+${me.points} points`) : (u ? u.presentFamilyAwards : 'Family awards')}</h1>
    ${me && html`<p>${u ? u.presentBestRound(me.best) : `Best round · ${me.best} points`}</p>`}
    <ul class="patch">${awards.map(({ title, ids }, i) => html`
      <li key=${title}><span aria-hidden="true">${['👑', '🦁', '🧠', '🪨', '🍀'][i]}</span>
        <div><strong>${u?.presentAwards?.[title] ?? title}</strong><p>${ranking.length > 24 && ids.length > 6
          ? (u ? u.presentShareAward(ids.includes(view.me.id), ids.length) : `${ids.includes(view.me.id) ? 'You and ' + (ids.length - 1) + ' others' : ids.length + ' players'} share this award`)
          : ids.length
            ? tList(ids.map((id) => (id === view.me.id ? (u ? u.youWord : 'You') : who(id).name)))
            : (u ? u.presentNobodyTime : 'Nobody this time')}</p></div>
      </li>`)}</ul>
  </main>`;
}

function Status({ s, row }) {
  const u = ui();
  if (!row) return s.round === s.rounds ? (u ? u.presentJoinNextGame : 'Join us for the next game.') : (u ? u.presentJoinNextRound : 'You’ll join in next round.');
  if (s.phase === 'roundEnd') return u ? u.presentGameTotal(row.points) : `Game total · ${row.points} points`;
  if (row.status === 'safe') return s.phase === 'reveal' && s.riskers.includes(row.id)
    ? (u ? u.presentAllFourGood : 'All four good gifts! Your points are safe.') : (u ? u.presentPointsSafe : 'Your points are safe this round.');
  if (s.phase === 'reveal') {
    const gift = REWARDS[s.gift];
    const giftLabel = u?.presentRewards?.[s.gift] ?? gift.label;
    return row.status === 'coal' ? (u ? u.presentCoalSafe : 'Coal! Your earlier points are safe.') : `${gift.icon} ${giftLabel} · ${gift.gain}`;
  }
  if (s.phase === 'countdown') return u ? u.presentHereComes : 'Here comes the next present…';
  if (s.pick) return s.pick === 'keep' ? (u ? u.presentKeepLocked : 'Keep locked in. Waiting for the family.') : (u ? u.presentRiskLocked : 'Risk locked in. Waiting for the family.');
  return u ? u.presentRiskOdds(s.remaining, Math.round(100 / s.remaining)) : `1 in ${s.remaining} hides coal · ${Math.round(100 / s.remaining)}% risk`;
}

export function PresentPhone({ view, send }) {
  const u = ui();
  const s = view.scene;
  useLayoutEffect(() => { window.scrollTo(0, 0); }, [s.round, s.phase]);
  if (s.phase === 'results') return html`<${GiftResults} view=${view} />`;
  const row = s.rows.find((r) => r.id === view.me.id);
  const active = row?.status === 'active';
  const choose = s.phase === 'choose' && active;
  const pick = (choice) => send({ t: 'presentPick', sceneId: view.sceneId, choice });
  const label = !row ? (u ? u.presentWatching : 'Watching this round')
    : row.status === 'safe' ? (u ? u.presentSafelyBanked : 'Safely banked')
      : row.status === 'coal' ? (u ? u.presentCoalRound : 'Coal this round')
        : (u ? u.presentInBag : 'In your bag');
  return html`<main class=${`screen gift-phone gift-${s.phase}`}>
    <header><div><p class="kicker">${u ? u.roundOf(s.round, s.rounds) : `Round ${s.round} of ${s.rounds}`}${s.paused ? ` · ${u ? u.paused : 'Paused'}` : ''}</p><h1>${u ? u.presentTitle : 'One More Present'}</h1></div>
      ${s.phase !== 'reveal' && html`<${PresentTimer} s=${s} />`}</header>
    <section class="patch gift-bag" aria-live="polite">
      <b>${label}</b>
      <strong>${!row ? '🎄' : active ? s.amount : row.bank}${row && html`<small> ${u ? u.pointsUnit : 'points'}</small>`}</strong>
      <${GiftStrip} s=${s} />
      <p><${Status} s=${s} row=${row} /></p>
    </section>
    ${choose && html`<section class="gift-options">
      <button class="gift-keep" aria-pressed=${s.pick === 'keep'} disabled=${!!s.pick} onClick=${() => pick('keep')}>
        <${Knit} name="mitten" color="#FFF1D1" /><span><strong>${u ? u.presentKeepBtn : 'Keep my points'}</strong><small>${u ? u.presentKeepSub(s.amount) : `Save ${s.amount} and sit out this round`}</small></span></button>
      <button class="gift-risk" aria-pressed=${s.pick === 'risk'} disabled=${!!s.pick} onClick=${() => pick('risk')}>
        <${Knit} name="gift" color="#FFF1D1" /><span><strong>${u ? u.presentRiskBtn : 'One more present'}</strong><small>${u ? u.presentRiskSub(s.amount) : `Risk ${s.amount} for a bigger prize`}</small></span></button>
      <p>${s.pick ? (u ? u.presentSecretUntil : 'Your choice stays secret until the countdown.') : (u ? u.presentTimeoutKeeps : 'If time runs out, you keep your points.')}</p>
    </section>`}
    ${s.canReact && html`<${Reactions} view=${view} send=${send} />`}
    ${!choose && !s.canReact && row && html`<p class="gift-watch">${s.phase === 'roundEnd' ? (u ? u.presentWatchScores : 'Watch the TV for the scores.') : (u ? u.presentWatchFamily : 'Watch the TV with the family!')}</p>`}
  </main>`;
}
