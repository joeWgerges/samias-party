import { html, useEffect, useLayoutEffect } from '/vendor/preact.js';
import { byId, Person, useSeconds, useTVPage } from '/shared.js';
import { speak, hush, sfx } from '/sound.js';

const LETTERS = ['A', 'B', 'C', 'D'];
const COLORS = ['red', 'blue', 'green', 'yellow'];

function RoundClock({ s }) {
  const left = useSeconds(s.endsAt);
  const value = s.paused ? Math.ceil((s.remainingMs ?? 0) / 1000) : left;
  if (s.phase !== 'play' && s.phase !== 'countdown') return null;
  return html`<div class=${`joes-clock ${s.paused ? 'is-paused' : ''}`} role="timer" aria-label=${s.paused ? 'Timer paused' : `${value ?? 0} seconds left`}>
    <b>${s.paused ? 'Ⅱ' : value ?? 0}</b><span>${s.paused ? 'Paused' : s.phase === 'countdown' ? 'Reveal in' : 'seconds'}</span>
  </div>`;
}

function Award({ view, tv = false }) {
  const s = view.scene;
  const who = byId(view);
  const winners = s.winners ?? [];
  const paged = useTVPage(view, winners, 6);
  const large = s.ranking.length > 24 && winners.length > 6;
  const visible = large ? (tv ? paged.items : winners.slice(0, 6)) : winners;
  return html`<header class="joes-award"><span class="joes-trophy" aria-hidden="true">🏆</span>
    <p class="kicker">Who Knows the Joes?</p>
    <h1>${winners.length ? 'Knows the Joes Best' : 'More surprises to discover'}</h1>
    <div class=${`joes-winners ${winners.length > 6 ? 'joes-winners-many' : ''}`}>${visible.map((id) => html`<${Person} key=${id} p=${who(id)} />`)}</div>
    ${large && html`<p class="joes-page">${winners.length} joint winners · ${tv ? `Names ${paged.start + 1}–${paged.start + paged.items.length} · page ${paged.page + 1} / ${paged.pages}` : 'Your result is below.'}</p>`}
    <p>${winners.length > 1 ? 'A family tie! These players had the most correct guesses.' : winners.length ? 'The most correct guesses in this game.' : 'No correct guesses this time. Try another round together.'}</p>
  </header>`;
}

function Scoreboard({ view, tv = false }) {
  const s = view.scene;
  const who = byId(view);
  const paged = useTVPage(view, s.ranking ?? [], 12);
  const large = tv && s.ranking.length > 24;
  return html`<div>${large && html`<p class="joes-page">Players ${paged.start + 1}–${paged.start + paged.items.length} of ${s.ranking.length} · page ${paged.page + 1} / ${paged.pages}</p>`}<ol start=${large ? paged.start + 1 : 1} class=${`joes-scores ${s.ranking.length > 9 ? 'joes-many' : ''}`}>
    ${(large ? paged.items : s.ranking ?? []).map((r) => html`<li key=${r.id} class=${(s.winners ?? []).includes(r.id) ? 'joes-winner' : ''}>
      <${Person} p=${who(r.id)} /><span>${r.right} right</span><b>+${r.points}</b>
    </li>`)}
  </ol></div>`;
}

function RevealLine({ s, name }) {
  if (s.skipped) return html`<p class="joes-reveal-line">Question skipped. No points this round.</p>`;
  if (s.answer === null || s.answer === undefined) return html`<p class="joes-reveal-line">${name} didn’t choose this time. No points this round.</p>`;
  return html`<p class="joes-reveal-line"><b>${name} picked ${LETTERS[s.answer]}.</b> Correct guesses earn 100 points.
    ${(s.gains?.[s.featured] ?? 0) > 0 && html`<span class="joes-bonus">Everyone knew! ${name} gets +50.</span>`}
  </p>`;
}

function Answer({ s, option, index, view, onPick }) {
  const who = byId(view);
  const reveal = s.phase === 'reveal';
  const correct = reveal && s.answer === index && !s.skipped;
  const members = reveal ? Object.entries(s.picks ?? {}).filter(([id, pick]) => pick === index && id !== s.featured).map(([id]) => id) : [];
  const contents = html`<div class="joes-answer-heading"><span class="joes-letter">${LETTERS[index]}</span><strong>${option}</strong>
    ${correct && html`<span class="joes-check" aria-label="Featured player’s answer">✓</span>`}
    ${!reveal && s.pick === index && html`<span class="joes-check" aria-label="Your locked answer">✓</span>`}
  </div>
  ${reveal && html`<div class=${`joes-picks ${members.length > 6 || s.total > 12 ? 'joes-picks-many' : ''}`}>
    ${(s.total > 24 ? [] : members).map((id) => html`<span key=${id} class="joes-voter"><${Person} p=${who(id)} />${(s.gains?.[id] ?? 0) > 0 && html`<b>+${s.gains[id]}</b>`}</span>`)}
    ${s.total > 24 && members.length > 0 && html`<b class="joes-guess-count">${members.length} ${members.length === 1 ? 'guess' : 'guesses'}</b>`}
    ${!members.length && html`<small class="joes-empty">No guesses here</small>`}
  </div>`}`;
  const cls = `joes-answer joes-${COLORS[index]} ${correct ? 'joes-correct' : ''} ${!reveal && s.pick === index ? 'joes-selected' : ''}`;
  return onPick
    ? html`<button class=${cls} disabled=${s.phase !== 'play' || s.pick !== null && s.pick !== undefined || !s.playing} onClick=${() => onPick(index)} aria-label=${`${LETTERS[index]}. ${option}`} aria-pressed=${s.pick === index}>${contents}</button>`
    : html`<section class=${cls}>${contents}</section>`;
}

export function JoesTV({ view, sound }) {
  const s = view.scene;
  const name = s.featuredName ?? byId(view)(s.featured).name;
  const countdown = useSeconds(s.phase === 'countdown' ? s.endsAt : null);
  useEffect(() => {
    if (!sound || s.phase !== 'play') return;
    speak(`${s.question} ${s.choices.map((c, i) => `${LETTERS[i]}. ${c}.`).join(' ')}`);
    return hush;
  }, [s.round, s.phase, sound]);
  useEffect(() => {
    if (s.phase === 'countdown' && !s.paused && countdown > 0 && sound) sfx.tick();
  }, [s.phase, countdown, sound, s.paused]);
  useEffect(() => {
    if ((s.phase === 'reveal' || s.phase === 'results') && sound) sfx.reveal();
  }, [s.phase, sound]);
  if (s.phase === 'results') return html`<main class=${`joes-tv joes-results ${s.ranking.length > 24 ? 'joes-large' : ''}`}><${Award} view=${view} tv=${true} /><section class="patch joes-score-patch"><${Scoreboard} view=${view} tv=${true} /></section></main>`;
  return html`<main class=${`joes-tv joes-phase-${s.phase} ${s.total > 12 ? 'joes-crowd' : ''}`}>
    <header class="joes-topline"><div><p class="kicker">Who Knows the Joes? · ${s.round} of ${s.rounds}</p><p class="joes-featured"><${Person} p=${byId(view)(s.featured)} /> is in the spotlight</p></div><${RoundClock} s=${s} /></header>
    <h1 class="joes-question">${s.question}</h1>
    ${s.phase === 'reveal'
      ? html`<${RevealLine} s=${s} name=${name} />`
      : html`<p class="joes-instruction">${s.paused ? 'Timer paused. Take your time choosing on your phone.' : s.phase === 'countdown' ? 'Answers locked. Here comes the reveal…' : `${name} chooses secretly. Everyone else guesses.`}</p>`}
    <div class="joes-answers">${s.choices.map((option, i) => html`<${Answer} key=${i} s=${s} option=${option} index=${i} view=${view} />`)}</div>
    ${s.phase !== 'reveal' && html`<p class="joes-progress" aria-live="polite">${s.answered} of ${s.total} answers locked${s.paused ? ' · Timer paused' : ''}</p>`}
    ${s.phase === 'countdown' && html`<div class="joes-countdown" aria-live="polite"><p>${s.paused ? 'Reveal paused. Take a moment together.' : `What did ${name} pick?`}</p><b key=${countdown}>${s.paused ? Math.ceil((s.remainingMs ?? 0) / 1000) : countdown ?? 3}</b></div>`}
  </main>`;
}

export function JoesPhone({ view, send }) {
  const s = view.scene;
  // The admin may have scrolled down to advance from the previous reveal.
  useLayoutEffect(() => { window.scrollTo(0, 0); }, [s.round, s.phase]);
  const featured = view.me?.id === s.featured;
  const name = s.featuredName ?? byId(view)(s.featured).name;
  const pick = (option) => {
    if (s.phase !== 'play' || !s.playing || s.pick !== null && s.pick !== undefined) return;
    send({ t: 'joesPick', sceneId: view.sceneId, option });
  };
  if (s.phase === 'results') return html`<main class="screen joes-phone joes-results">${s.ranking.length > 24 && html`<section class="patch joes-own-score"><b>Your result</b><p>${s.ranking.find(r => r.id === view.me.id)?.right ?? 0} right · +${s.ranking.find(r => r.id === view.me.id)?.points ?? 0} points</p></section>`}<${Award} view=${view} /><section class="patch joes-score-patch"><${Scoreboard} view=${view} /></section></main>`;
  const locked = s.pick !== null && s.pick !== undefined;
  const reveal = s.phase === 'reveal';
  return html`<main class=${`screen joes-phone joes-phase-${s.phase}`}>
    <header class="joes-phone-top"><div><p class="kicker">Question ${s.round} of ${s.rounds}</p><p>${featured ? 'Your turn in the spotlight' : `All about ${name}`}</p></div><${RoundClock} s=${s} /></header>
    <h1 class="joes-question">${s.question}</h1>
    ${reveal ? html`<${RevealLine} s=${s} name=${name} />` : html`<p class="joes-instruction" aria-live="polite">${!s.playing ? 'You can join in next game. Guess along with the family!' : locked ? featured ? 'Your answer is locked. Let the family guess!' : 'Your guess is locked. Watch the TV!' : s.paused ? 'Timer paused. You can still choose your answer.' : s.phase === 'countdown' ? 'Answers locked. Watch the TV for the reveal!' : featured ? 'Pick what YOU would choose. Keep it secret!' : `Guess what ${name} would choose.`}</p>`}
    <div class="joes-answers">${s.choices.map((option, i) => html`<${Answer} key=${i} s=${s} option=${option} index=${i} view=${view} onPick=${!reveal ? pick : null} />`)}</div>
    ${reveal && html`<p class="joes-personal-result" aria-live="polite">${s.skipped || s.answer === null || s.answer === undefined ? 'Next question, fresh start!' : featured ? s.gains?.[view.me.id] ? 'Everyone knew you! +50 points' : 'Now they know you a little better.' : (s.gains?.[view.me.id] ?? 0) > 0 ? 'You knew it! +100 points' : locked ? 'A surprise! Better luck next question.' : 'You didn’t guess this time.'}</p>`}
    ${!reveal && html`<p class="joes-progress">${s.answered} of ${s.total} answers locked</p>`}
  </main>`;
}
