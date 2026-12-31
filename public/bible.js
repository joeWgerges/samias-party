import { html, useEffect, useLayoutEffect } from '/vendor/preact.js';
import { useSeconds, useTVPage, byId, Person, Knit, list, ordinal } from '/shared.js';
import { speak, hush, sfx } from '/sound.js';
import { ui, speechLang, tOrd, tList, tTriviaQuestion, tTriviaOption, tTriviaNote, tClue, tRef } from '/i18n-core.js';

// Kids play at their own pace. The question belongs on that phone only.
export function ReadQuestion({ card }) {
  const u = ui();
  useEffect(() => {
    if (card.pick !== null) hush();
    return hush;
  }, [card.at, card.pick]);
  if (!('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) {
    return html`<p class="read-help">${u ? u.readAskGrownup : 'Ask a grown-up to read the choices with you.'}</p>`;
  }
  const read = () => {
    const trQ = tTriviaQuestion(card.question);
    const trOpts = card.options.map((opt) => tTriviaOption(card.question, opt));
    const trNote = tTriviaNote(card.question, card.note);
    const text = card.pick === null
      ? [trQ, ...trOpts.map((answer, i) => `${'ABC'[i]}. ${answer}.`)].join(' ')
      : (u ? u.readAnswerIs(trOpts[card.answer], trNote) : `The answer is ${trOpts[card.answer]}. ${trNote ?? ''}`);
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = speechLang();
    speech.rate = 0.85;
    hush();
    window.speechSynthesis.speak(speech);
  };
  return html`<button class="read-question" onClick=${read}><span aria-hidden="true">♪</span> ${u ? u.readAloudBtn : 'Read aloud'}</button>`;
}

const mystery = (s, phone = false) => {
  const u = phone ? ui() : null;
  return s.kind === 'person' ? (u ? u.clueWhoAmI : 'Who am I?') : (u ? u.clueWhereAmI : 'Where am I?');
};

function Hints({ s, phone = false }) {
  const u = phone ? ui() : null;
  return html`<ol class="clue-hints" aria-live="polite">${[0, 1, 2].map((i) => {
    const hintText = s.hints[i] ? (phone ? tClue(s.hints[i]) : s.hints[i]) : (u ? u.clueMoreToCome : 'More to come…');
    const refText = s.refs && (phone ? tRef(s.refs[i]) : s.refs[i]);
    return html`<li key=${i} class=${s.hints[i] ? 'shown' : 'later'}>
      <b aria-label=${u ? u.clueHintN(i + 1) : 'Hint ' + (i + 1)}>${i + 1}</b>
      <div>${hintText}${s.refs && html`<small>${refText}</small>`}</div>
    </li>`;
  })}</ol>`;
}

function Choices({ view, send, phone = false }) {
  const s = view.scene;
  return html`<div class="clue-options">${s.options.map((option, i) => {
    const disp = phone ? tClue(option) : option;
    const label = html`<b>${'ABCD'[i]}</b><span>${disp}</span>`;
    if (!send) return html`<div class="clue-choice">${label}</div>`;
    return html`<button class="clue-choice" aria-label=${disp} aria-pressed=${s.pick === i}
      disabled=${s.paused || s.pick !== null || !s.playing}
      onClick=${() => send({ t: 'cluePick', option: i, sceneId: view.sceneId })}>${label}</button>`;
  })}</div>`;
}

function ClueClock({ s, phone = false }) {
  const u = phone ? ui() : null;
  const seconds = useSeconds(s.endsAt);
  if (s.paused) {
    const rem = Math.ceil(s.remainingMs / 1000);
    return html`<span class="clue-pause">${u ? u.cluePausedSec(rem) : `Paused · ${rem}s`}</span>`;
  }
  return html`<div class="clue-clock"><span>${s.hints.length < 3 ? (u ? u.clueNextHint : 'Next hint') : (u ? u.clueReveal : 'Reveal')}</span>
    <b class=${'timer' + (seconds <= 3 ? ' low' : '')}>${seconds}</b></div>`;
}

function ResultList({ view, phone = false }) {
  const u = phone ? ui() : null;
  const { ranking, phase } = view.scene;
  const who = byId(view);
  const final = phase === 'results';
  const rows = final ? ranking : ranking.filter((r) => r.place);
  const page = useTVPage(view, rows, phone ? Math.max(1, rows.length) : 16, 8000);
  const large = view.players.length > 24 && !phone;
  if (!rows.length) return html`<div class="clue-nobody"><${Knit} name="clues" color="#8E1F2F" /><h2>${u ? u.clueNoCorrect : 'No correct guesses this time.'}</h2></div>`;
  return html`${page.pages > 1 && html`<p class="clue-page-note">${final ? 'Places' : 'Correct guesses'} ${page.start + 1}–${page.start + page.items.length} · Page ${page.page + 1} of ${page.pages} · Auto-changing</p>`}<ol class=${'clue-list' + (rows.length > 9 ? ' many' : '') + (large ? ' clue-large-list' : '')}>
    ${page.items.map((r, i) => html`<li key=${r.id} class=${(final ? r.points === ranking[0].points && r.points > 0 : r.place === 1) ? 'best' : ''}>
      ${large && html`<span class="clue-place">${final ? page.start + i + 1 : r.place}</span>`}<${Person} p=${who(r.id)} /><small>${final ? (u ? u.clueRightCount(r.right) : r.right + ' right') : (u ? u.clueHintN(r.hint) : 'Hint ' + r.hint)}</small>
      <b>${final ? '' : '+'}${r.points}</b>
    </li>`)}
  </ol>`;
}

function Final({ view, phone }) {
  const u = phone ? ui() : null;
  const s = view.scene;
  const who = byId(view);
  const top = s.ranking[0]?.points ?? 0;
  const winners = s.ranking.filter((r) => r.points === top);
  const mine = s.ranking.find((r) => r.id === view.me?.id);
  const winner = !top ? (u ? u.clueTryAnother : 'Try another mystery!')
    : winners.length > 2 ? (u ? u.clueManyTied(winners.length) : `${winners.length} tied for first`)
      : winners.length === 2 ? (u ? u.clueTwoTied : 'A tie for first!')
        : (u ? u.clueWinnerWins(who(winners[0].id).name) : who(winners[0].id).name + ' wins!');
  return html`<main class=${phone ? 'screen clue-phone clue-final' : `clue-tv clue-final ${view.players.length > 24 ? 'clue-large' : ''}`}>
    <div class="clue-victory">
      <${Knit} name="star" color="#F2C15C" />
      <p class="kicker">${u ? u.rules.clues.title : 'Bible Clue Race'}</p><h1>${winner}</h1>
      ${top > 0 && winners.length === 2 && html`<p>${(phone ? tList : list)(winners.map((r) => who(r.id).name))}</p>`}
      <p>${mine
        ? (u ? u.clueYourFinal(mine.points, mine.firsts) : `You earned ${mine.points} points and guessed first ${mine.firsts} ${mine.firsts === 1 ? 'time' : 'times'}.`)
        : top ? (u ? u.clueWinningPts(top) : top + ' winning points') : (u ? u.clueNoGuessesYet : 'No correct guesses yet.')}</p>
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
      : `${s.answered} of ${s.total} guesses locked · ${[350, 325, 300][s.hints.length - 1]} points for first correct`}</p>
  </main>`;
}

export function CluePhone({ view, send }) {
  const u = ui();
  const s = view.scene;
  useLayoutEffect(() => window.scrollTo(0, 0), [s.round, s.phase]);
  if (s.phase === 'results') return html`<${Final} view=${view} phone=${true} />`;
  const over = s.phase === 'reveal';
  const mine = over && s.ranking.find((r) => r.id === view.me.id);
  const chosen = s.pick !== null;
  return html`<main class=${'screen clue-phone clue-' + s.phase}>
    <header><div><p class="kicker">${u ? u.clueMysteryOf(s.round, s.rounds) : `Mystery ${s.round} of ${s.rounds}`}</p><h1>${over ? tClue(s.answer) : mystery(s, true)}</h1></div>
      ${!over && html`<${ClueClock} s=${s} phone=${true} />`}</header>
    ${over && html`<p class="clue-outcome" role="status">${mine?.place
      ? (u ? u.clueOutcomePlace(tOrd(mine.place), mine.points) : `${ordinal(mine.place)} correct · +${mine.points} points`)
      : chosen ? (u ? u.clueYouGuessed(tClue(s.options[s.pick])) : `You guessed ${s.options[s.pick]}.`)
        : (u ? u.clueWatchNext : 'Watch for the next mystery!')}</p>`}
    <${Hints} s=${s} phone=${true} />
    ${!over && html`<${Choices} view=${view} send=${send} phone=${true} />
      <p class="clue-foot" role="status">${!s.playing ? (u ? u.clueJoinNext : 'You can join the next mystery.')
        : chosen ? (u ? u.clueGuessLocked : 'Guess locked. Watch the TV!')
          : s.paused ? (u ? u.clueHostPaused : 'The host paused the race.')
            : (u ? u.clueOneGuess : 'One guess only. Tap when you know it!')}</p>`}
  </main>`;
}
