import { html, useEffect, useLayoutEffect } from '/vendor/preact.js';
import { useSeconds, useTVPage, byId, Person, Knit, list, ordinal } from '/shared.js';
import { speak, hush, sfx } from '/sound.js';

// Kids play at their own pace. The question belongs on that phone only.
export function ReadQuestion({ card }) {
  useEffect(() => {
    if (card.pick !== null) hush();
    return hush;
  }, [card.at, card.pick]);
  if (!('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) return html`<p class="read-help">Ask a grown-up to read the choices with you.</p>`;
  const read = () => {
    const text = card.pick === null
      ? [card.question, ...card.options.map((answer, i) => `${'ABC'[i]}. ${answer}.`)].join(' ')
      : `The answer is ${card.options[card.answer]}. ${card.note ?? ''}`;
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = 'en-US';
    speech.rate = .85;
    hush();
    window.speechSynthesis.speak(speech);
  };
  return html`<button class="read-question" onClick=${read}><span aria-hidden="true">♪</span> Read aloud</button>`;
}

const mystery = (s) => s.kind === 'person' ? 'Who am I?' : 'Where am I?';

function Hints({ s }) {
  return html`<ol class="clue-hints" aria-live="polite">${[0,1,2].map((i) => html`
    <li key=${i} class=${s.hints[i] ? 'shown' : 'later'}>
      <b aria-label=${'Hint ' + (i + 1)}>${i + 1}</b>
      <div>${s.hints[i] ?? 'More to come…'}${s.refs && html`<small>${s.refs[i]}</small>`}</div>
    </li>`)}</ol>`;
}

function Choices({ view, send }) {
  const s = view.scene;
  return html`<div class="clue-options">${s.options.map((option, i) => {
    const label = html`<b>${'ABCD'[i]}</b><span>${option}</span>`;
    if (!send) return html`<div class="clue-choice">${label}</div>`;
    return html`<button class="clue-choice" aria-label=${option} aria-pressed=${s.pick === i}
      disabled=${s.paused || s.pick !== null || !s.playing}
      onClick=${() => send({ t: 'cluePick', option: i, sceneId: view.sceneId })}>${label}</button>`;
  })}</div>`;
}

function ClueClock({ s }) {
  const seconds = useSeconds(s.endsAt);
  if (s.paused) return html`<span class="clue-pause">Paused · ${Math.ceil(s.remainingMs / 1000)}s</span>`;
  return html`<div class="clue-clock"><span>${s.hints.length < 3 ? 'Next hint' : 'Reveal'}</span>
    <b class=${'timer' + (seconds <= 3 ? ' low' : '')}>${seconds}</b></div>`;
}

function ResultList({ view, phone = false }) {
  const { ranking, phase } = view.scene;
  const who = byId(view);
  const final = phase === 'results';
  const rows = final ? ranking : ranking.filter((r) => r.place);
  const page = useTVPage(view, rows, phone ? Math.max(1, rows.length) : 16, 8000);
  const large = view.players.length > 24 && !phone;
  if (!rows.length) return html`<div class="clue-nobody"><${Knit} name="clues" color="#8E1F2F" /><h2>No correct guesses this time.</h2></div>`;
  return html`${page.pages > 1 && html`<p class="clue-page-note">${final ? 'Places' : 'Correct guesses'} ${page.start + 1}–${page.start + page.items.length} · Page ${page.page + 1} of ${page.pages} · Auto-changing</p>`}<ol class=${'clue-list' + (rows.length > 9 ? ' many' : '') + (large ? ' clue-large-list' : '')}>
    ${page.items.map((r, i) => html`<li key=${r.id} class=${(final ? r.points === ranking[0].points && r.points > 0 : r.place === 1) ? 'best' : ''}>
      ${large && html`<span class="clue-place">${final ? page.start + i + 1 : r.place}</span>`}<${Person} p=${who(r.id)} /><small>${final ? r.right + ' right' : 'Hint ' + r.hint}</small>
      <b>${final ? '' : '+'}${r.points}</b>
    </li>`)}
  </ol>`;
}

function Final({ view, phone }) {
  const s = view.scene;
  const who = byId(view);
  const top = s.ranking[0]?.points ?? 0;
  const winners = s.ranking.filter((r) => r.points === top);
  const mine = s.ranking.find((r) => r.id === view.me?.id);
  const winner = !top ? 'Try another mystery!' : winners.length > 2 ? `${winners.length} tied for first`
    : winners.length === 2 ? 'A tie for first!' : who(winners[0].id).name + ' wins!';
  return html`<main class=${phone ? 'screen clue-phone clue-final' : `clue-tv clue-final ${view.players.length > 24 ? 'clue-large' : ''}`}>
    <div class="clue-victory">
      <${Knit} name="star" color="#F2C15C" />
      <p class="kicker">Bible Clue Race</p><h1>${winner}</h1>
      ${top > 0 && winners.length === 2 && html`<p>${list(winners.map((r) => who(r.id).name))}</p>`}
      <p>${mine ? `You earned ${mine.points} points and guessed first ${mine.firsts} ${mine.firsts === 1 ? 'time' : 'times'}.` : top ? top + ' winning points' : 'No correct guesses yet.'}</p>
    </div>
    <section class="patch"><${ResultList} view=${view} phone=${phone} /></section>
  </main>`;
}

export function ClueTV({ view, sound }) {
  const s = view.scene;
  useEffect(() => {
    if (!sound || s.paused) return;
    if (s.phase === 'play') {
      sfx.ding(s.hints.length);
      speak((s.hints.length === 1 ? mystery(s) + ' ' : '') + s.hints.at(-1));
    } else if (s.phase === 'reveal') {
      sfx.reveal();
      const first = s.ranking.find((r) => r.place === 1);
      speak(`The answer is ${s.answer}! ${first ? byId(view)(first.id).name + ' got it first!' : ''}`);
    } else sfx.reveal();
    return hush;
  }, [view.sceneId, sound]);
  if (s.phase === 'results') return html`<${Final} view=${view} />`;
  const over = s.phase === 'reveal';
  const first = over && s.ranking.find((r) => r.place === 1);
  return html`<main class=${'clue-tv clue-' + s.phase + (view.players.length > 24 ? ' clue-large' : '')}>
    <header><div><p class="kicker">Bible Clue Race · Mystery ${s.round} of ${s.rounds}</p>
      <h1>${over ? s.answer : mystery(s)}</h1></div>
      ${!over && html`<${ClueClock} s=${s} />`}
    </header>
    <div class="clue-stage">
      <${Hints} s=${s} />
      ${over ? html`<section class="patch"><${ResultList} view=${view} /></section>` : html`<${Choices} view=${view} />`}
    </div>
    <p class="clue-foot">${over ? first ? `${byId(view)(first.id).name} got it first · +${first.points} points` : 'Use the references to look up the story.'
      : `${s.answered} of ${s.total} guesses locked · ${[350,325,300][s.hints.length-1]} points for first correct`}</p>
  </main>`;
}

export function CluePhone({ view, send }) {
  const s = view.scene;
  useLayoutEffect(() => window.scrollTo(0,0), [s.round, s.phase]);
  if (s.phase === 'results') return html`<${Final} view=${view} phone=${true} />`;
  const over = s.phase === 'reveal';
  const mine = over && s.ranking.find((r) => r.id === view.me.id);
  const chosen = s.pick !== null;
  return html`<main class=${'screen clue-phone clue-' + s.phase}>
    <header><div><p class="kicker">Mystery ${s.round} of ${s.rounds}</p><h1>${over ? s.answer : mystery(s)}</h1></div>
      ${!over && html`<${ClueClock} s=${s} />`}</header>
    ${over && html`<p class="clue-outcome" role="status">${mine?.place ? `${ordinal(mine.place)} correct · +${mine.points} points` : chosen ? `You guessed ${s.options[s.pick]}.` : 'Watch for the next mystery!'}</p>`}
    <${Hints} s=${s} />
    ${!over && html`<${Choices} view=${view} send=${send} />
      <p class="clue-foot" role="status">${!s.playing ? 'You can join the next mystery.' : chosen ? 'Guess locked. Watch the TV!' : s.paused ? 'The host paused the race.' : 'One guess only. Tap when you know it!'}</p>`}
  </main>`;
}
