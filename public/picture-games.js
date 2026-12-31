import { html, useLayoutEffect, useEffect, useRef, useState } from '/vendor/preact.js';
import { Timer, Person, Knit, Steps, ModePicker, byId, useTVPage } from '/shared.js';
import { MODES, findMode } from '/modes.js';
import { isPictureGame, PICTURE_GAMES } from '/picture-catalog.js';
import { stopCues } from '/picture-audio.js';
import { ui, speechLang, tRule, tMode } from '/i18n-core.js';
import { BoatTV, BoatPhone, BoatDemo } from '/picture-boat.js';
import { FactoryTV, FactoryPhone, FactoryDemo } from '/picture-factory.js';
import { HideTV, HidePhone, HideDemo } from '/picture-hide.js';
import { MashupTV, MashupPhone, MashupDemo } from '/picture-mashup.js';
import { SnackTV, SnackPhone, SnackDemo } from '/picture-snack.js';
import { EchoTV, EchoPhone, EchoDemo } from '/picture-echo.js';
import { MittenTV, MittenPhone, MittenDemo } from '/picture-mitten.js';
import { HuntTV, HuntPhone, HuntDemo } from '/picture-hunt.js';

const games = {
  boat: [BoatTV, BoatPhone, BoatDemo], factory: [FactoryTV, FactoryPhone, FactoryDemo],
  hide: [HideTV, HidePhone, HideDemo], mashup: [MashupTV, MashupPhone, MashupDemo],
  snack: [SnackTV, SnackPhone, SnackDemo], echo: [EchoTV, EchoPhone, EchoDemo],
  mitten: [MittenTV, MittenPhone, MittenDemo], hunt: [HuntTV, HuntPhone, HuntDemo],
};
export const pictureScene = (s) => isPictureGame(s.type === 'intro' ? s.game : s.type);

function PhonePictureModePicker({ view, send }) {
  const u = ui();
  const { game, mode } = view.scene;
  if (!MODES[game]) return null;
  if (!view.controls.length) {
    const active = tMode(game, findMode(game, mode));
    return html`<p class="mode-waiting">${u ? u.waitingForHost(active?.title) : `${active?.title} · Waiting for the host`}</p>`;
  }
  return html`<div class="mode-picker" role="group" aria-label=${u ? u.gameModeAria : 'Game mode'}>
    ${MODES[game].map((m) => {
      const loc = tMode(game, m);
      return html`<button key=${m.id} type="button" aria-label=${loc.title} aria-pressed=${mode === m.id}
        onClick=${() => send({ t: 'control', do: 'mode', mode: m.id, sceneId: view.sceneId })}>
        <strong>${loc.title}</strong><span>${loc.description}</span>
      </button>`;
    })}
  </div>`;
}

function Lesson({ view, phone, send, sound }) {
  const u = phone ? ui() : null;
  const { game } = view.scene;
  const Demo = games[game][2];
  const info = phone ? tRule(game, PICTURE_GAMES[game]) : PICTURE_GAMES[game];
  // Speech is optional and user-initiated. Only the fixed public lesson is
  // read. No player names, room data or answers enter the speech engine.
  const current = useRef(null);
  const [reading, setReading] = useState(false);
  const [available, setAvailable] = useState(Boolean(window.speechSynthesis && window.SpeechSynthesisUtterance));
  const stop = () => {
    if (!current.current) return;
    current.current = null;
    window.speechSynthesis.cancel();
    setReading(false);
  };
  useEffect(() => stop, [game]);
  const speak = () => {
    if (current.current) return stop();
    stopCues();
    try {
      const line = new SpeechSynthesisUtterance(info.steps.join(' '));
      line.lang = phone ? speechLang() : 'en-US';
      line.rate = 0.9;
      line.onend = line.onerror = (event) => {
        if (current.current !== line) return;
        current.current = null;
        setReading(false);
        if (event.type === 'error') setAvailable(false);
      };
      current.current = line;
      setReading(true);
      window.speechSynthesis.speak(line);
    } catch { current.current = null; setReading(false); setAvailable(false); }
  };
  const speakLabel = reading ? (u ? u.pgStopReading : 'Stop reading') : (u ? u.pgHearHow : 'Hear how to play');
  return html`<main class=${phone ? 'screen pg-lesson' : 'pg-lesson'} data-game=${game} data-phase="intro">
    <div class="pg-lesson-title">
      <h1>${info.title}</h1>
      ${available && html`<button type="button" class="pg-speak" onClick=${speak} aria-pressed=${reading}
        title=${speakLabel} aria-label=${speakLabel}>
        <svg viewBox="0 0 32 32" width="30" height="30" fill="currentColor" aria-hidden="true">
          ${reading ? html`<rect x="7" y="7" width="18" height="18" rx="3"/>`
              : html`<path d="M3 11h6L17 4v24l-8-7H3z"/><path d="M21 11q5 5 0 10M25 7q9 9 0 18" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"/>`}
        </svg>
      </button>`}
    </div>
    <div class="pg-sample" onClickCapture=${stop}><${Demo} sound=${sound} phone=${phone} /></div>
    <section class="pg-instructions patch">${phone ? html`<ol class="steps">${info.steps.map((step) => html`<li>${step}</li>`)}</ol>` : html`<${Steps} game=${game} />`}</section>
    ${phone ? html`<${PhonePictureModePicker} view=${view} send=${send} />` : html`<${ModePicker} view=${view} send=${send} />`}
  </main>`;
}

function Scores({ view, phone }) {
  const u = phone ? ui() : null;
  const { ranking, type } = view.scene;
  const who = byId(view);
  const paged = !phone && ranking.length > 24;
  const page = useTVPage(view, paged ? ranking : []);
  const visible = paged ? page.items : ranking;
  const mine = ranking.find((row) => row.id === view.me?.id);
  const leaders = ranking.filter((row) => row.rank === 1 && row.points > 0);
  const winners = leaders.length === 1 ? (u ? u.clueWinnerWins(who(leaders[0].id).name) : who(leaders[0].id).name + ' wins!')
    : leaders.length && leaders.length === ranking.length ? (u ? u.pgEveryoneWins : 'Everyone wins!')
      : leaders.length ? (u ? u.clueTwoTied : 'A tie for first!') : (u ? u.pgRoundComplete : 'Round complete');
  const gameInfo = phone ? tRule(type, PICTURE_GAMES[type]) : PICTURE_GAMES[type];
  return html`<main class=${phone ? 'screen pg-scores' : `pg-scores${paged ? ' pg-scores-paged' : ''}`} data-game=${type} data-phase="results">
    <div class="pg-medal">
      <${Knit} name=${leaders.length ? 'star' : PICTURE_GAMES[type].icon} color="#E8B23A" />
      <p>${gameInfo.title}</p>
      <h1>${winners}</h1>
      ${mine && html`<p class="pg-earned">${u
        ? u.pgEarnedLine(mine.points, view.me.score, ranking.length > 24 ? mine.rank : null)
        : `+${mine.points} this game · ${view.me.score} total${ranking.length > 24 ? ` · Place ${mine.rank}` : ''}`}</p>`}
    </div>
    <section class="patch pg-board">
      <h2>${u ? u.pgPointsThisGame : 'Points this game'}</h2>
      ${paged && html`<p class="pg-page-count" data-picture-page=${page.page + 1} aria-label=${`Players ${page.start + 1} to ${page.start + visible.length} of ${ranking.length}; page ${page.page + 1} of ${page.pages}`}>
        <span>${page.start + 1}–${page.start + visible.length} / ${ranking.length}</span>
        <span aria-hidden="true">${Array.from({ length: page.pages }, (_, index) => html`<i class=${index === page.page ? 'pg-page-active' : ''}></i>`)}</span>
      </p>`}
      <ol class=${ranking.length > 12 ? 'pg-long' : ranking.length > 6 ? 'pg-wide' : ''}>
        ${visible.map((row) => html`<li key=${row.id} data-player=${row.id} class=${row.id === view.me?.id ? 'pg-mine' : ''}>
          <span>${row.points > 0 ? row.rank : '·'}</span>
          <${Person} p=${who(row.id)} /><b>+${row.points}</b>
        </li>`)}
      </ol>
    </section>
  </main>`;
}

export function PictureScreen({ view, phone = false, send, sound = false }) {
  const u = phone ? ui() : null;
  const s = view.scene;
  useLayoutEffect(() => {
    if (phone) window.scrollTo(0, 0);
  }, [phone, s.type, s.phase, s.round]);
  useEffect(() => () => stopCues(), [s.type]);
  if (s.type === 'intro') return html`<${Lesson} view=${view} phone=${phone} send=${send} sound=${sound} />`;
  if (s.phase === 'results') return html`<${Scores} view=${view} phone=${phone} />`;
  const game = phone ? tRule(s.type, PICTURE_GAMES[s.type]) : PICTURE_GAMES[s.type];
  const Component = games[s.type][phone ? 1 : 0];
  const act = (fields) => {
    if (phone && s.playing && !s.paused) send({ ...fields, t: 'picture', sceneId: view.sceneId });
  };
  return html`<main class=${phone ? 'screen pg-phone' : 'pg-tv'} data-game=${s.type}
      data-mode=${s.mode} data-phase=${s.phase} data-round=${s.round} data-paused=${s.paused ? 'yes' : 'no'}>
    <header class="pg-top">
      <div class="pg-number" aria-label=${u ? u.roundOf(s.round, s.rounds) : 'Round ' + s.round + ' of ' + s.rounds}>
        <${Knit} name=${PICTURE_GAMES[s.type].icon} color="#8E1F2F" />${s.round}<span>/</span>${s.rounds}
      </div>
      <h1>${game.title}</h1>
      ${s.paused ? html`<span class="timer">${Math.ceil(s.remainingMs / 1000)}</span>` : html`<${Timer} endsAt=${s.endsAt} />`}
    </header>
    <div class="pg-body" inert=${s.paused ? '' : undefined}>
      ${phone && !s.playing
        ? html`<div class="pg-wait"><${Knit} name="snowflake" color="#E8B23A" />
            <strong>${s.round < s.rounds ? (u ? u.sitOutTitle : 'You’re in next round') : (u ? u.sitOutNextGame : 'You’re in next game')}</strong></div>`
        : html`<${Component} key=${s.round} view=${view} send=${act} sound=${sound && !s.paused} />`}
    </div>
    ${s.paused && html`<div class="pg-curtain" role="status"><div><span aria-hidden="true">Ⅱ</span> ${u ? u.paused : 'Paused'}</div></div>`}
  </main>`;
}
