import { isPictureGame } from '/picture-catalog.js';
import { pictureScene, PictureScreen } from '/picture-games.js';
import { html, render, useState, useEffect, useRef } from '/vendor/preact.js';
import { dressPage } from '/knit.js';
import * as arena from '/arena-phone.js';
import * as swipe from '/swipe-phone.js';
import { PresentPhone } from '/present-phone.js';
import { WhispersPhone } from '/whispers-phone.js';
import { RescuePhone } from '/rescue-phone.js';
import { CluePhone, ReadQuestion } from '/bible.js';
import { JoesPhone } from '/joes.js';
import { INKS, INK_NAMES, SIZES, SHEET, PAPER, inkStroke } from '/ink.js';
import { MODES, findMode } from '/modes.js';
import { BRAND_TITLE, Slogan, PartyLights, apiUrl, roomFromLocation, normalizeRoom, connect, syncClock, useSeconds, Timer, Knit, Person, RULES, Tiles, clock, Art, keepFresh } from '/shared.js';
import {
  useLang, LangPicker, LangSwitch, ui, tOrd, tPlace, tList, tRule, tMode, tControl,
  tTeamName, tAwardTitle, tServerError, tServerNotice, tContent, tWordleMeaning,
  tTriviaQuestion, tTriviaOption, tTriviaNote, tRef,
} from '/i18n.js';

dressPage();
const tokenKey = (code) => `samia-token:${code}`;
const store = {
  get(code) { try { return localStorage.getItem(tokenKey(code)); } catch { return null; } },
  set(code, v) { try { v ? localStorage.setItem(tokenKey(code), v) : localStorage.removeItem(tokenKey(code)); } catch { /* private window */ } },
};
const buzz = (pattern) => navigator.vibrate?.(pattern);
let net;
let onProgress = () => {};
let onNotice = () => {};
let onDrawing = () => {};
let onRejoin = () => {};

async function stayAwake() {
  try { await navigator.wakeLock?.request('screen'); } catch { /* not allowed, no harm done */ }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) stayAwake(); });

const phoneById = (view) => {
  const u = ui();
  const m = new Map(view.players.map((p) => [p.id, p]));
  return (id) => m.get(id) ?? { id, name: u ? u.someoneLeft : 'Someone who left', color: '#4B5563', motif: 'star' };
};

function impostorResultLines(s, who) {
  const u = ui();
  const impostor = who(s.impostorId).name;
  if (!u) {
    if (s.stole) return [`${impostor} was caught, then stole it`, 'They guessed the word and take 200 points.'];
    if (s.caught) return [`You caught ${impostor}`, s.guess ? `Their guess was "${s.guess}". Wrong.` : 'They ran out of time to guess.'];
    return [`${impostor} fooled you all`, s.tied ? 'The vote was tied, so the impostor walks away with 400 points.' : 'Nobody pinned it on them. That is 400 points.'];
  }
  if (s.stole) return [u.impStoleTitle(impostor), u.impStoleBody];
  if (s.caught) return [u.impCaughtTitle(impostor), s.guess ? u.impCaughtWrong(tContent(s.guess)) : u.impCaughtTime];
  return [u.impFooledTitle(impostor), s.tied ? u.impFooledTied : u.impFooledBody];
}

function PhoneSteps({ game }) {
  const rule = tRule(game, RULES[game]);
  return html`<ol class="steps">${rule.steps.map((s) => html`<li>${s}</li>`)}</ol>`;
}

function PhoneModePicker({ view, send }) {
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

function Join({ roomCode, error, onEnterRoom }) {
  const u = ui();
  const [name, setName] = useState('');
  const [code, setCode] = useState(roomCode || '');
  const [checking, setChecking] = useState(false);
  const [localError, setLocalError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    stayAwake();
    if (!roomCode) {
      const clean = normalizeRoom(code);
      if (clean.length !== 4) return setLocalError('Type the 4-letter room code shown on the TV.');
      setLocalError('');
      setChecking(true);
      try {
        const res = await fetch(apiUrl(`/api/rooms/${clean}`));
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.exists) throw new Error(data.error || 'Room not found.');
        history.replaceState(null, '', `/join/${clean}`);
        onEnterRoom(clean, name);
      } catch (err) {
        setLocalError(err.message || 'Room not found.');
      } finally {
        setChecking(false);
      }
      return;
    }
    net.send({ t: 'join', name });
  };

  const shownError = localError || error;
  return html`<main class="screen join-form">
    <${PartyLights} compact=${true} />
    <h1>${BRAND_TITLE}</h1>
    <${Slogan} showDanceFloor=${true} />
    <form class="patch" onSubmit=${submit}>
      <${LangPicker} label=${u?.chooseLanguage} />
      ${roomCode
        ? html`<div class="room-pill"><span>${u ? u.roomBadge : 'Room'} <b>${roomCode}</b></span><a href="/">${u ? u.switchRoom : 'Switch room'}</a></div>`
        : html`<label for="code">${u ? u.roomCodeLabel : 'Room code'}</label>
          <input id="code" class="code-input" value=${code} onInput=${(e) => { setCode(normalizeRoom(e.target.value)); setLocalError(''); }} maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder=${u ? u.roomCodePlaceholder : '4-letter code on TV'} />`}
      <label for="name">${u ? u.yourName : 'Your name'}</label>
      <input id="name" aria-describedby="nickname-notice" value=${name} onInput=${(e) => setName(e.target.value)} maxlength="14" autocomplete="off" autocapitalize="words" enterkeyhint="go" placeholder=${u ? u.namePlaceholder : 'What the family calls you'} />
      <small id="nickname-notice">${u ? u.nicknameNotice : 'Use a nickname. The site owner can see your name, score and play time for up to 30 days after the room’s last activity.'}</small>
      ${shownError && html`<p class="error" role="alert">${tServerError(shownError)}</p>`}
      <button class="primary" disabled=${checking || !name.trim() || (!roomCode && code.length !== 4)}>
        ${checking ? (u ? u.joiningBtn : 'Joining…') : (u ? u.joinParty : 'Join the party')}
      </button>
    </form>
  </main>`;
}

function Lobby({ view }) {
  const u = ui();
  const place = 1 + view.players.filter((p) => p.score > view.me.score).length;
  const captain = view.players.find((p) => p.id === view.captainId);
  const scored = view.players.some((p) => p.score > 0);
  return html`<main class=${`screen ${view.me.captain ? '' : 'centre'}`}>
    <div class="badge"><${Knit} name=${view.me.motif} color="#F7ECD6" cls="hero" /><h1>${view.me.name}</h1>
      <p>${scored
        ? (u ? u.lobbyScorePlace(view.me.score, place, view.players.length) : `${view.me.score} points, ${tOrd(place)} of ${view.players.length}`)
        : view.players.length > 24
          ? (u ? u.youAreInCrowd(view.players.length) : `You’re in! ${view.players.length} players · Watch the TV for your name.`)
          : (u ? u.youAreIn : 'You are in. Find your colour on the big screen.')}</p></div>
    ${view.me.captain
      ? [true, false].map((pictures) => {
          const group = view.games.filter((g) => isPictureGame(g.id) === pictures);
          if (!group.length) return null;
          return html`<section class="stack" key=${String(pictures)}>
            <h2 class="kicker">${pictures ? (u ? u.playByPicture : 'Play by picture') : (u ? u.moreFamilyGames : 'More family games')}</h2>
            ${group.map((g) => {
              const rule = tRule(g.id, RULES[g.id]);
              return html`<button key=${g.id} class="game" data-game=${g.id} disabled=${!g.ready} onClick=${() => net.send({ t: 'control', do: 'start', game: g.id, sceneId: view.sceneId })}>
                <${Knit} name=${RULES[g.id].icon} color="#8E1F2F" /><span><strong>${rule.title}</strong><small>${g.ready ? rule.blurb : (u ? u.needsPlayers(g.min) : `Needs ${g.min} players`)}</small></span></button>`;
            })}
          </section>`;
        })
      : html`<p class="kicker">${captain ? (u ? u.captainPicking(captain.name) : `${captain.name} is picking a game`) : (u ? u.waitingForGame : 'Waiting for a game')}</p>`}
  </main>`;
}

const Intro = ({ view }) => {
  const rule = tRule(view.scene.game, RULES[view.scene.game]);
  return html`<main class="screen"><div class="badge"><${Knit} name=${RULES[view.scene.game].icon} color="#F7ECD6" cls="hero" /><h1>${rule.title}</h1></div>
    <section class="patch"><${PhoneSteps} game=${view.scene.game} /></section>
    <${PhoneModePicker} view=${view} send=${(msg) => net.send(msg)} /></main>`;
};

function Hooves({ view }) {
  const u = ui();
  const s = view.scene;
  const root = useRef();
  const [next, setNext] = useState(null);
  const [caught, setCaught] = useState(false);
  const live = useRef({ last: null, pending: 0, frozen: false, frozenAt: 0, running: false, steps: 0 });
  const l = live.current;
  if (s.frozen && !l.frozen) { l.frozenAt = performance.now(); buzz([80, 40, 80]); }
  l.frozen = s.frozen;
  l.running = s.phase === 'run' && !s.finished;
  const paint = () => root.current?.style.setProperty('--at', Math.min(1, l.steps / s.goal));

  useEffect(() => {
    onProgress = (progress) => {
      const mine = progress[view.me.id];
      if (!mine) return;
      l.steps = mine[0] + l.pending;
      paint();
    };
    const flush = setInterval(() => {
      if (l.pending) net.send({ t: 'tap', n: l.pending });
      l.pending = 0;
    }, 100);
    const stopZoom = (e) => e.preventDefault();
    root.current.addEventListener('touchstart', stopZoom, { passive: false });
    return () => { onProgress = () => {}; clearInterval(flush); };
  }, []);

  const tap = (side) => {
    if (!l.running) return;
    if (l.frozen) {
      if (performance.now() - l.frozenAt < 450) return; // time to react
      net.send({ t: 'flinch' });
      buzz(200);
      setCaught(true);
      setTimeout(() => setCaught(false), 700);
      return;
    }
    if (side === l.last) return;
    l.last = side;
    l.pending++;
    l.steps++;
    setNext(side === 'left' ? 'right' : 'left');
    buzz(8);
    paint();
  };
  const seconds = useSeconds(s.phase === 'countdown' ? s.endsAt : null);
  const title = s.finished ? `${tOrd(s.place)}!`
    : s.phase === 'countdown' ? `${Math.min(3, seconds)}`
      : caught ? (u ? u.raceSantaSaw : 'Santa saw that')
        : s.frozen ? (u ? u.raceFreeze : 'Freeze!')
          : (u ? u.raceRun : 'Run!');
  return html`<main ref=${root} class=${`hooves ${s.finished ? 'finished' : s.frozen ? 'frozen' : ''} ${caught ? 'caught' : ''}`}>
    <div class="hoof-top"><h1>${title}</h1><div class="meter"><i></i></div>
      <p>${s.finished ? (u ? u.raceFinishedHint : 'You made it. Heckle the others.') : s.frozen ? (u ? u.raceThumbsOff : 'Thumbs off') : (u ? u.raceLeftRight : 'Left, right, left, right')}</p></div>
    <div class="pads">
      ${['left', 'right'].map((side) => html`<button key=${side} class=${next === side || (next === null && side === 'left') ? 'next' : ''} disabled=${s.finished} onPointerDown=${(e) => { e.preventDefault(); tap(side); }}>${side === 'left' ? (u ? u.left : 'Left') : (u ? u.right : 'Right')}</button>`)}
    </div>
  </main>`;
}

const Ballot = ({ ids, mine, who, me }) => html`<div class="ballot">${ids.filter((id) => id !== me).map((id) => html`
  <button key=${id} class=${mine === id ? 'picked' : ''} aria-pressed=${mine === id} onClick=${() => { buzz(10); net.send({ t: 'vote', target: id }); }}><${Person} p=${who(id)} /></button>`)}</div>`;
const Gain = ({ points }) => {
  const u = ui();
  return html`<p class="gain">${u ? u.gainPoints(points) : (points ? `+${points} points` : 'No points this time')}</p>`;
};
const SitOut = () => {
  const u = ui();
  return html`<main class="screen centre"><h1>${u ? u.sitOutTitle : 'You are in next round'}</h1><p>${u ? u.sitOutBody : 'Watch the big screen for now.'}</p></main>`;
};

function Peek({ secret, category }) {
  const u = ui();
  const [open, setOpen] = useState(false);
  const show = (e) => { e.preventDefault(); setOpen(true); };
  const hide = () => setOpen(false);
  return html`<button class=${`peek ${open ? 'open' : ''}`} onPointerDown=${show} onPointerUp=${hide} onPointerLeave=${hide} onPointerCancel=${hide} onContextMenu=${(e) => e.preventDefault()}
    onKeyDown=${(e) => { if (e.key === ' ' || e.key === 'Enter') show(e); }} onKeyUp=${hide}>
    <small>${tContent(category)}</small>
    ${open ? html`<strong>${secret.impostor ? (u ? u.impYouAre : 'You are the impostor') : tContent(secret.word)}</strong><small>${secret.impostor ? (u ? u.impBluff : 'Bluff. You only know the category.') : (u ? u.impEveryoneElse : 'Everyone but the impostor has this word.')}</small>`
      : html`<strong>${u ? u.impHoldToPeek : 'Hold to peek'}</strong><small>${u ? u.impKeepSecret : 'Keep your screen to yourself'}</small>`}
  </button>`;
}

function Impostor({ view }) {
  const u = ui();
  const s = view.scene;
  const who = phoneById(view);
  const me = view.me.id;
  if (s.phase === 'result') {
    const [title, line] = impostorResultLines(s, who);
    const wordText = tContent(s.word);
    return html`<main class="screen centre"><p class="kicker">${u ? u.impWordWas(wordText) : `The word was ${wordText}`}</p><h1>${title}</h1><p>${line}</p>${s.playing && html`<${Gain} points=${s.gains[me]} />`}</main>`;
  }
  if (!s.playing) return html`<${SitOut} />`;
  if (s.phase === 'guess') return s.impostorId === me
    ? html`<main class="screen"><div class="ask"><${Timer} endsAt=${s.endsAt} /><h1 class="question">${u ? u.impCaughtGuess : 'They caught you. What was the word?'}</h1></div>
        <div class="ballot words">${s.words.map((w) => html`<button key=${w} onClick=${() => net.send({ t: 'guess', word: w })}>${tContent(w)}</button>`)}</div></main>`
    : html`<main class="screen centre"><h1>${u ? u.impIsImpostor(who(s.impostorId).name) : `${who(s.impostorId).name} is the impostor`}</h1><p>${u ? u.impOneGuess : 'They get one guess at the word. Look innocent.'}</p></main>`;
  if (s.phase === 'vote') return html`<main class="screen"><div class="ask"><${Timer} endsAt=${s.endsAt} /><h1 class="question">${u ? u.impWhoIs : 'Who is the impostor?'}</h1></div>
    <${Ballot} ids=${s.order} mine=${s.myVote} who=${who} me=${me} /></main>`;
  const speaker = s.turns[s.turn];
  const ready = s.ready.includes(me);
  const waitingLeft = s.order.filter((id) => who(id).connected).length - s.ready.length;
  return html`<main class="screen">
    <${Peek} secret=${s.secret} category=${s.category} key=${s.round} />
    ${s.phase === 'deal' && html`<button class="primary" disabled=${ready} onClick=${() => net.send({ t: 'ready' })}>${ready ? (u ? u.impWaitingMore(waitingLeft) : `Waiting for ${waitingLeft} more`) : (u ? u.impGotIt : 'Got it')}</button>`}
    ${s.phase === 'clues' && (speaker === me
      ? html`<div class="your-turn"><h1>${u ? u.impYourTurn : 'Your turn'}</h1><p>${u ? u.impSayOneClue : 'Say one clue out loud.'}</p><button class="primary" onClick=${() => { net.send({ t: 'said' }); }}>${u ? u.impISaidIt : 'I said it'}</button></div>`
      : html`<div class="badge"><h1>${u ? u.impSpeakerUp(who(speaker).name) : `${who(speaker).name} is up`}</h1><p>${u ? u.impListenVague : 'Listen for anything vague.'}</p></div>`)}
    ${s.phase === 'discuss' && html`<div class="badge"><h1>${u ? u.impWhoFaking : 'Who is faking it?'}</h1><p>${u ? u.impTalkItOut : 'Talk it out. Voting opens soon.'}</p><${Timer} endsAt=${s.endsAt} /></div>`}
  </main>`;
}

const KEYS = ['qwertyuiop', 'asdfghjkl', '>zxcvbnm<'];
function WordleBoard({ view }) {
  const u = ui();
  const { rows, done, place } = view.scene.mine;
  const [typed, setTyped] = useState('');
  const [notice, setNotice] = useState(null);
  const live = useRef({});
  live.current = { typed, done };
  useEffect(() => { setTyped(''); setNotice(null); }, [rows.length]);
  const press = (key) => {
    const now = live.current;
    if (now.done) return;
    if (key === '>') {
      if (now.typed.length < 5) return setNotice({ text: 'Needs five letters', at: Date.now() });
      return net.send({ t: 'word', word: now.typed });
    }
    setNotice(null);
    buzz(6);
    setTyped((word) => (key === '<' ? word.slice(0, -1) : (word + key).slice(0, 5)));
  };
  useEffect(() => {
    onNotice = (text) => { setNotice({ text, at: Date.now() }); buzz([40, 40, 40]); };
    const type = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key === 'Enter' ? '>' : e.key === 'Backspace' ? '<' : /^[a-z]$/i.test(e.key) ? e.key.toLowerCase() : null;
      if (key) { e.preventDefault(); press(key); }
    };
    addEventListener('keydown', type);
    return () => { onNotice = () => {}; removeEventListener('keydown', type); };
  }, []);
  const known = {};
  for (const { word, marks } of rows) [...word].forEach((c, i) => { if (!known[c] || 'xyg'.indexOf(marks[i]) > 'xyg'.indexOf(known[c])) known[c] = marks[i]; });
  const solved = view.scene.solved;
  const statusText = notice ? tServerNotice(notice.text)
    : place ? (u ? u.wordleSolvedIn(tOrd(place), rows.length) : `${tOrd(place)}! Solved in ${rows.length}`)
      : done ? (u ? u.wordleOut : 'Out of guesses')
        : solved ? (u ? u.wordleSomeSolved(solved) : `${solved} solved it. Keep going`)
          : (u ? u.wordleWordOf(view.scene.round, view.scene.rounds) : `Word ${view.scene.round} of ${view.scene.rounds}`);
  return html`<main class="wordle">
    <div class="wordle-top"><p role="status">${statusText}</p><p>${u ? u.wordleFinishedOf(view.scene.finished, view.scene.racing) : `${view.scene.finished} of ${view.scene.racing} finished`}</p></div>
    <div class="board"><div>${[0, 1, 2, 3, 4, 5].map((i) => {
      const row = rows[i];
      const current = i === rows.length && !done;
      return html`<${Tiles} key=${current && notice ? `${i}-${notice.at}` : i} word=${row?.word ?? (current ? typed : '')} marks=${row?.marks} cls=${current && notice ? 'shake' : ''} />`;
    })}</div></div>
    ${done
      ? html`<div class="wordle-done"><h1>${place === 1 ? (u ? u.wordleGotFirst : 'You got it first') : place ? (u ? u.wordleGotIt : 'You got it') : (u ? u.wordleSoClose : 'So close')}</h1><p>${place ? (u ? u.wordleWatchSweat : 'Watch the others sweat.') : (u ? u.wordleWordComesUp : 'The word comes up when the round ends.')}</p></div>`
      : html`<div class="keys">${KEYS.map((line) => html`<div>${[...line].map((k) => html`<button key=${k} class=${`${known[k] ?? ''} ${k === '>' || k === '<' ? 'wide' : ''}`} aria-label=${k === '>' ? (u ? u.wordleEnter : 'Enter') : k === '<' ? (u ? u.wordleDelete : 'Delete') : k} onPointerDown=${(e) => { e.preventDefault(); press(k); }}>${k === '>' ? (u ? u.wordleEnter : 'Enter') : k === '<' ? (u ? u.wordleDelete : 'Del') : k}</button>`)}</div>`)}</div>`}
  </main>`;
}

function WordleResult({ view }) {
  const u = ui();
  const s = view.scene;
  const who = phoneById(view);
  const mine = s.ranking.find((r) => r.id === view.me.id);
  const first = s.ranking[0]?.place ? s.ranking[0] : null;
  const meaning = tWordleMeaning(s.answer);
  return html`<main class="screen centre"><p class="kicker">${u ? u.wordleTheWordWas : 'The word was'}</p><${Tiles} word=${s.answer} marks="ggggg" cls="answer" />
    ${meaning && html`<p class="wordle-meaning">(${meaning})</p>`}
    <h1>${!first ? (u ? u.wordleNobodyGot : 'Nobody got it') : first.id === view.me.id ? (u ? u.wordleGotFirst : 'You got it first') : (u ? u.wordleSomeoneFirst(who(first.id).name) : `${who(first.id).name} got it first`)}</h1>
    ${first && html`<p>${u ? u.wordleTimeTries(clock(first.seconds), first.tries) : `In ${clock(first.seconds)}, with ${first.tries} ${first.tries === 1 ? 'guess' : 'guesses'}.`}</p>`}${mine && html`<${Gain} points=${mine.points} />`}</main>`;
}

const Missed = ({ missed }) => {
  const u = ui();
  return missed.length
    ? html`<section class="patch missed"><h2>${u ? u.triviaWorthLook : 'Worth a look'}</h2><ul>${missed.map((m) => {
        const q = tTriviaQuestion(m.q);
        const ans = tTriviaOption(m.q, m.answer);
        const said = tTriviaOption(m.q, m.said);
        const ref = tRef(m.ref);
        return html`<li key=${m.q}><span>${q}</span><b>${ans}</b><small>${u ? u.triviaYouSaid(ref, said) : `${ref}. You said ${said}.`}</small></li>`;
      })}</ul></section>`
    : html`<p class="gain">${u ? u.triviaNoWrong : 'Not one wrong answer'}</p>`;
};

function Trivia({ view }) {
  const u = ui();
  const s = view.scene;
  const who = phoneById(view);
  if (s.phase === 'results') {
    const mine = s.ranking.find((r) => r.id === view.me.id);
    const best = s.ranking[0]?.right ?? 0;
    const top = s.ranking.filter((r) => r.right === best);
    const topNames = tList(top.map((r) => who(r.id).name));
    return html`<main class="screen"><div class="badge"><h1>${mine ? (u ? u.triviaScoreOf(mine.right, s.total) : `${mine.right} of ${s.total}`) : (u ? u.triviaAllDone : 'All done')}</h1>
      <p>${!best ? (u ? u.triviaToughOne : 'Tough one.') : mine?.right === best ? (top.length > 1 ? (u ? u.triviaTiedFirst : 'You tied for first.') : (u ? u.triviaYouWin : 'You win.')) : (u ? u.triviaTopGot(topNames, best) : `${topNames} got ${best}.`)}</p><${Gain} points=${mine?.points} /></div>
      ${mine && html`<${Missed} missed=${s.missed} />`}</main>`;
  }
  if (!s.playing) return html`<${SitOut} />`;
  const m = s.mine;
  if (m.done) return html`<main class="screen"><div class="badge"><h1>${u ? u.triviaScoreOf(m.right, s.total) : `${m.right} of ${s.total}`}</h1><p>${s.racing - s.finished > 0 ? (u ? u.triviaYouFinishedRest(s.racing - s.finished) : `You are finished. ${s.racing - s.finished} still going.`) : (u ? u.triviaEveryoneFinished : 'Everyone is finished.')}</p></div><${Missed} missed=${m.missed} /></main>`;
  const answered = m.pick !== null;
  const trQuestion = tTriviaQuestion(m.question);
  const trOptions = m.options.map((opt) => tTriviaOption(m.question, opt));
  const trNote = tTriviaNote(m.question, m.note);
  const trRef = tRef(m.ref);
  return html`<main class=${`screen trivia-card ${s.mode}`} key=${m.at}><p class="kicker">${u ? u.triviaQuestionOf(m.at + 1, s.total, m.right) : `Question ${m.at + 1} of ${s.total}. ${m.right} right`}</p><h1 class="question">${trQuestion}</h1>
    ${s.mode === 'kids' && html`<${ReadQuestion} card=${m} />`}
    <div class="choices">${trOptions.map((option, i) => html`<button key=${i} disabled=${answered} class=${!answered ? '' : i === m.answer ? 'right' : i === m.pick ? 'wrong' : 'other'} onClick=${() => { buzz(10); net.send({ t: 'choose', option: i, at: m.at, sceneId: view.sceneId }); }}><b>${'ABCD'[i]}</b>${option}</button>`)}</div>
    ${answered && html`<div class="verdict" role="status"><h2>${m.pick === m.answer ? (u ? u.triviaCorrect : 'Correct') : (u ? u.triviaNotQuite(trOptions[m.answer]) : `Not quite. It was ${trOptions[m.answer]}`)}</h2><p><b>${trRef}</b>${trNote ? ` ${trNote}` : ''}</p>
      <button class="primary" onClick=${() => net.send({ t: 'onward', at: m.at })}>${m.at + 1 < s.total ? (u ? u.triviaNextQ : 'Next question') : (u ? u.triviaSeeHow : 'See how I did')}</button></div>`}</main>`;
}

function Sketchpad({ view }) {
  const u = ui();
  const s = view.scene;
  const canvas = useRef();
  const pad = useRef({ strokes: [], cleared: null, pen: null, id: Date.now() }).current;
  const [tool, setTool] = useState({ c: 0, w: 1 });
  const [, redrawButtons] = useState(0);
  pad.tool = tool;
  pad.done = s.done;

  const paint = () => {
    const ctx = canvas.current.getContext('2d');
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, SHEET, SHEET);
    for (const stroke of pad.strokes) inkStroke(ctx, stroke);
    redrawButtons((n) => n + 1);
  };
  // Ink goes out while the finger is still down, so time running out never loses a line.
  const flush = () => {
    const pen = pad.pen;
    if (!pen || pen.sent === pen.stroke.p.length) return;
    net.send({ t: 'ink', ...pen.stroke, p: pen.stroke.p.slice(pen.sent) });
    pen.sent = pen.stroke.p.length;
  };
  const resend = () => { net.send({ t: 'redraw', strokes: pad.strokes }); if (pad.pen) pad.pen.sent = pad.pen.stroke.p.length; };

  useEffect(() => {
    paint();
    onDrawing = (strokes) => { if (!pad.strokes.length) { pad.strokes = strokes; paint(); } };
    onRejoin = resend; // the connection dropped, so the server may have missed something
    net.send({ t: 'mydrawing' });
    const timer = setInterval(flush, 150);
    const hold = (e) => e.preventDefault();
    canvas.current.addEventListener('touchstart', hold, { passive: false });
    return () => { flush(); clearInterval(timer); onDrawing = () => {}; onRejoin = () => {}; };
  }, []);

  const spot = (e) => {
    const box = canvas.current.getBoundingClientRect();
    return [((e.clientX - box.left) / box.width) * SHEET, ((e.clientY - box.top) / box.height) * SHEET].map((n) => Math.max(0, Math.min(SHEET, Math.round(n))));
  };
  const down = (e) => {
    e.preventDefault();
    if (pad.pen || pad.done) return; // one finger at a time
    try { canvas.current.setPointerCapture(e.pointerId); } catch { /* the finger is already gone */ }
    const stroke = { k: ++pad.id, ...pad.tool, p: spot(e) };
    pad.pen = { pointer: e.pointerId, stroke, sent: 0 };
    pad.strokes.push(stroke);
    pad.cleared = null;
    inkStroke(canvas.current.getContext('2d'), stroke);
  };
  const move = (e) => {
    if (pad.pen?.pointer !== e.pointerId) return;
    const { stroke } = pad.pen;
    const ctx = canvas.current.getContext('2d');
    for (const point of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) {
      const [x, y] = spot(point);
      const [lastX, lastY] = stroke.p.slice(-2);
      if (Math.hypot(x - lastX, y - lastY) < 5) continue;
      stroke.p.push(x, y);
      inkStroke(ctx, { ...stroke, p: [lastX, lastY, x, y] });
    }
  };
  const up = (e) => {
    if (pad.pen?.pointer !== e.pointerId) return;
    flush();
    pad.pen = null;
    redrawButtons((n) => n + 1);
  };
  const undo = () => {
    if (pad.cleared) { pad.strokes = pad.cleared; pad.cleared = null; resend(); } else { pad.strokes.pop(); net.send({ t: 'undo' }); }
    paint();
  };
  const clear = () => { pad.cleared = pad.strokes; pad.strokes = []; resend(); paint(); };
  const empty = !pad.strokes.length;
  const inkNames = u?.inks ?? INK_NAMES;
  const sizeLabels = u ? [u.sketchThin, u.sketchMedium, u.sketchThick] : ['Thin', 'Medium', 'Thick'];

  return html`<main class="sketchpad">
    <div class="ask"><${Timer} endsAt=${s.endsAt} /><h1 class="question">${tContent(s.prompt)}</h1></div>
    <div class="easel"><canvas ref=${canvas} width=${SHEET} height=${SHEET} class=${s.done ? 'done' : ''} aria-label=${u ? u.sketchDrawingPad : 'Drawing pad'} onPointerDown=${down} onPointerMove=${move} onPointerUp=${up} onPointerCancel=${up} onContextMenu=${(e) => e.preventDefault()}></canvas></div>
    ${s.done
      ? html`<div class="stack"><p class="kicker">${u ? u.sketchFinishedOf(s.finished.length, s.artists.length) : `${s.finished.length} of ${s.artists.length} finished`}</p><button class="secondary" onClick=${() => net.send({ t: 'done', done: false })}>${u ? u.sketchKeepDrawing : 'Keep drawing'}</button></div>`
      : html`<div class="inks">${INKS.map((ink, c) => (c < 8 || ink === PAPER) && html`<button key=${c} class=${`${tool.c === c ? 'on' : ''} ${ink === PAPER ? 'eraser' : ''}`} style=${`--ink:${ink}`} aria-label=${inkNames[c]} aria-pressed=${tool.c === c} onClick=${() => setTool({ ...tool, c })}></button>`)}</div>
        <div class="tools">${SIZES.map((size, w) => html`<button key=${w} class=${`size ${tool.w === w ? 'on' : ''}`} aria-label=${sizeLabels[w]} aria-pressed=${tool.w === w} onClick=${() => setTool({ ...tool, w })}><i style=${`--size:${6 + w * 8}px`}></i></button>`)}
          <button class="quiet" disabled=${empty && !pad.cleared} onClick=${undo}>${u ? u.sketchUndo : 'Undo'}</button><button class="quiet" disabled=${empty} onClick=${clear}>${u ? u.sketchClear : 'Clear'}</button>
          <button class="primary" disabled=${empty} onClick=${() => { flush(); net.send({ t: 'done', done: true }); }}>${u ? u.sketchDone : 'Done'}</button></div>`}
  </main>`;
}

function SketchVote({ view }) {
  const u = ui();
  const s = view.scene;
  return html`<main class="screen"><div class="ask"><${Timer} endsAt=${s.endsAt} /><h1 class="question"><small>${u ? u.sketchPickBest : 'Pick the best'}</small> ${tContent(s.prompt)}</h1></div>
    <div class="hangings">${s.show.map((art, i) => html`<button key=${art} class=${s.pick === art ? 'picked' : ''} disabled=${art === s.mine} aria-label=${u ? u.sketchDrawingN(i + 1) : `Drawing ${i + 1}`} aria-pressed=${s.pick === art} onClick=${() => { buzz(10); net.send({ t: 'pick', art }); }}>
      <${Art} art=${art} room=${view.roomCode} lazy=${s.show.length > 24} /><span>${art === s.mine ? (u ? u.sketchYours : 'Yours') : s.pick === art ? (u ? u.sketchYourPick : 'Your pick') : i + 1}</span></button>`)}</div></main>`;
}

function SketchResult({ view }) {
  const u = ui();
  const s = view.scene;
  const who = phoneById(view);
  const mine = s.ranking.find((r) => r.artist === view.me.id);
  const top = s.ranking.filter((r) => s.winners.includes(r.art));
  const won = mine && s.winners.includes(mine.art);
  const topNames = tList(top.map((r) => who(r.artist).name));
  return html`<main class="screen centre"><p class="kicker">${tContent(s.prompt)}</p>
    <h1>${won ? (u ? u.sketchYouWin : 'You win this one')
      : top.length > 3 ? (u ? u.sketchManyTied(top.length) : `${top.length} artists tied for first`)
        : top.length ? (u ? (top.length > 1 ? u.sketchWinnersTie(topNames) : u.sketchWinnerWins(topNames)) : `${topNames} ${top.length > 1 ? 'tie' : 'wins'}`)
          : s.ranking.length ? (u ? u.sketchNobodyVoted : 'Nobody voted')
            : (u ? u.sketchNobodyDrew : 'Nobody drew a thing')}</h1>
    ${top[0] && html`<${Art} art=${won ? mine.art : top[0].art} room=${view.roomCode} cls="big" />`}
    ${mine && html`<p>${u ? u.sketchYourVotes(mine.votes) : (mine.votes ? `Yours got ${mine.votes} ${mine.votes === 1 ? 'vote' : 'votes'}.` : 'Yours got no votes. History will be kinder.')}</p>`}<${Gain} points=${s.gains[view.me.id]} /></main>`;
}

function Charades({ view }) {
  const u = ui();
  const s = view.scene;
  const who = phoneById(view);
  const guesser = who(s.guesserId).name;
  const team = tTeamName(s.teams[s.team].name);
  const myTeam = tTeamName(s.teams.find((t) => t.ids.includes(view.me.id))?.name);
  const [locked, setLocked] = useState(false);
  useEffect(() => { // a short pause so the next word is not called by accident
    if (s.phase !== 'act') return;
    setLocked(true);
    const id = setTimeout(() => setLocked(false), 900);
    return () => clearTimeout(id);
  }, [s.n, s.phase]);
  if (s.phase === 'tally') return html`<main class="screen centre"><p class="kicker">${u ? u.charTeamTurn(team, s.round, s.rounds) : (team ? `${team}, turn ${s.round} of ${s.rounds}` : `Turn ${s.round} of ${s.rounds}`)}</p>
    <h1>${s.winner !== null ? (u ? u.charTeamWins(tTeamName(s.teams[s.winner].name)) : `${s.teams[s.winner].name} wins`) : (u ? u.charGuesserGot(guesser, s.right) : `${guesser} got ${s.right}`)}</h1><${Gain} points=${s.gains[view.me.id]} /></main>`;
  if (s.phase === 'ready') {
    if (s.role === 'guesser') return html`<main class="screen centre"><p class="kicker">${team ?? (u ? u.charYourTurn : 'Your turn')}</p><h1>${u ? u.charYouGuessing : 'You are guessing'}</h1><p>${u ? u.charWatchOthers : 'Watch the others, not your phone. Shout out every guess.'}</p>
      <button class="primary" onClick=${() => net.send({ t: 'ready' })}>${u ? u.charImReady : 'I am ready'}</button></main>`;
    return html`<main class="screen centre"><p class="kicker">${myTeam ? (u ? u.charYouOnTeam(myTeam) : `You are on ${myTeam}`) : (u ? u.charTeamTurn(null, s.round, s.rounds) : `Turn ${s.round} of ${s.rounds}`)}</p>
      <h1>${s.role === 'actor' ? (u ? u.charGetOnFeet : 'Get on your feet') : (u ? u.charTeamIsUp(team) : `${team} is up`)}</h1><p>${s.role === 'actor' ? (u ? u.charActorWait(guesser) : `${guesser} is guessing. The word shows here when the clock starts.`) : (u ? u.charRivalWait : 'Sit back and heckle. No helping.')}</p></main>`;
  }
  if (s.role === 'guesser') return html`<main class="screen centre"><${Timer} endsAt=${s.endsAt} /><h1>${u ? u.charEyesUp : 'Eyes up'}</h1><p>${u ? u.charShoutGuesses(s.right) : `Shout your guesses. You have ${s.right} so far.`}</p></main>`;
  return html`<main class="screen act"><div class="ask"><${Timer} endsAt=${s.endsAt} /><p class="kicker">${s.role === 'actor' ? (u ? u.charActTogether : 'Act this out together. No talking') : (u ? u.charTeamActing(team) : `${team} is acting`)}</p></div>
    <div class="patch charade" key=${s.n}><strong>${tContent(s.word)}</strong></div>
    ${s.role === 'actor' ? html`<div class="calls"><button class="secondary" disabled=${locked} onClick=${() => net.send({ t: 'call', got: false, n: s.n })}>${u ? u.charSkip : 'Skip'}</button>
      <button class="primary" disabled=${locked} onClick=${() => { buzz(15); net.send({ t: 'call', got: true, n: s.n }); }}>${u ? u.charGotIt : 'Got it'}</button></div>` : ''}
    <p class="kicker">${u ? u.charRightSoFar(s.right) : `${s.right} right so far`}</p></main>`;
}

function RaceResults({ view }) {
  const u = ui();
  const i = view.scene.ranking.findIndex((r) => r.id === view.me.id);
  const mine = view.scene.ranking[i];
  if (!mine) return html`<${SitOut} />`;
  return html`<main class="screen centre"><${Knit} name="huskyA" color="#F7ECD6" cls="hero" /><h1>${tPlace(i + 1)}</h1>
    <p>${mine.seconds ? (u ? u.raceSeconds(mine.seconds.toFixed(1)) : `${mine.seconds.toFixed(1)} seconds`) : (u ? u.raceDidNotMakeIt : 'You did not quite get there')}${mine.flinches ? (u ? u.raceCaughtTimes(mine.flinches) : `, caught ${mine.flinches} time${mine.flinches === 1 ? '' : 's'}`) : ''}</p><${Gain} points=${mine.points} /></main>`;
}

function Finale({ view }) {
  const u = ui();
  const ranked = [...view.players].sort((a, b) => b.score - a.score);
  const place = ranked.findIndex((p) => p.id === view.me.id) + 1;
  const award = view.scene.awards.find((a) => a.id === view.me.id);
  return html`<main class="screen centre"><${Knit} name=${view.me.motif} color=${place === 1 ? '#E8B23A' : '#F7ECD6'} cls="hero" /><h1>${place === 1 ? (u ? u.finaleWin : 'You win Christmas') : tPlace(place)}</h1>
    <p>${u ? u.pointsCount(view.me.score) : `${view.me.score} points`}</p>${award && html`<p class="gain">${tAwardTitle(award.title)}</p>`}</main>`;
}

function Screen({ view }) {
  const { type, phase, playing } = view.scene;
  if (pictureScene(view.scene)) return html`<${PictureScreen} view=${view} phone=${true} send=${(msg) => net.send(msg)} />`;
  if (type === 'intro') return html`<${Intro} view=${view} />`;
  if (type === 'race') return phase === 'results' ? html`<${RaceResults} view=${view} />` : playing ? html`<${Hooves} view=${view} />` : html`<${SitOut} />`;
  if (type === 'impostor') return html`<${Impostor} view=${view} />`;
  const done = phase === 'results';
  const send = (msg) => net.send(msg);
  if (type === 'whispers') return html`<${WhispersPhone} view=${view} send=${send} />`;
  if (type === 'clues') return html`<${CluePhone} view=${view} send=${send} />`;
  if (type === 'rescue') return html`<${RescuePhone} view=${view} send=${send} />`;
  if (type === 'present') return html`<${PresentPhone} view=${view} send=${send} />`;
  if (type === 'joes') return html`<${JoesPhone} view=${view} send=${send} />`;
  if (type === 'snow') return done ? html`<${arena.SnowResults} view=${view} />` : playing ? html`<${arena.SnowPad} view=${view} send=${send} key=${view.scene.round} />` : html`<${SitOut} />`;
  if (type === 'slice') return done ? html`<${swipe.SliceResults} view=${view} />` : playing ? html`<${swipe.Slice} view=${view} send=${send} />` : html`<${SitOut} />`;
  if (type === 'flick') return done ? html`<${swipe.FlickResults} view=${view} />` : playing ? html`<${swipe.Flick} view=${view} send=${send} />` : html`<${SitOut} />`;
  if (type === 'duel') return done ? html`<${arena.DuelResults} view=${view} />` : html`<${arena.Duel} view=${view} send=${send} key=${`${view.scene.a}${view.scene.b}`} />`;
  if (type === 'tug') return done ? html`<${arena.TugResults} view=${view} />` : html`<${arena.Tug} view=${view} send=${send} />`;
  if (type === 'wordle') return phase === 'result' ? html`<${WordleResult} view=${view} />` : playing ? html`<${WordleBoard} view=${view} key=${view.scene.round} />` : html`<${SitOut} />`;
  if (type === 'trivia') return html`<${Trivia} view=${view} />`;
  if (type === 'sketch') return phase === 'draw' ? (playing ? html`<${Sketchpad} view=${view} key=${view.scene.round} />` : html`<${SitOut} />`) : phase === 'vote' ? html`<${SketchVote} view=${view} />` : html`<${SketchResult} view=${view} />`;
  if (type === 'charades') return html`<${Charades} view=${view} />`;
  if (type === 'finale') return html`<${Finale} view=${view} />`;
  return html`<${Lobby} view=${view} />`;
}

function App() {
  useLang(); // re-render phone screens whenever language changes
  const u = ui();
  const initialRoom = roomFromLocation();
  const [roomCode, setRoomCode] = useState(initialRoom);
  const [view, setView] = useState(null);
  const [mode, setMode] = useState(initialRoom && store.get(initialRoom) ? 'loading' : 'join');
  const [error, setError] = useState('');
  const [online, setOnline] = useState(true);

  function connectRoom(code, pendingName = null) {
    net?.stop();
    let saved = store.get(code);
    net = connect(`/ws?room=${encodeURIComponent(code)}`, {
      onStatus: setOnline,
      onNotFound: () => { store.set(code, null); setView(null); setMode('notfound'); },
      onOpen: () => {
        if (pendingName) {
          // Retain a pending name until the server answers, in case the
          // connection drops immediately after the room-code form submits.
          net.send({ t: 'join', name: pendingName });
        } else if (saved) {
          net.send({ t: 'hello', token: saved });
        }
      },
      onMessage: (msg) => {
        if (msg.t === 'welcome') { pendingName = null; saved = msg.token; store.set(code, msg.token); setError(''); setMode('play'); onRejoin(); window.dispatchEvent(new Event('party-rejoined')); }
        if (msg.t === 'drawing') onDrawing(msg.strokes);
        if (msg.t === 'view') { keepFresh(msg.view.version); syncClock(msg.view.now); setView(msg.view); }
        if (msg.t === 'race') onProgress(msg.progress);
        if (msg.t === 'tick') arena.live.tick(msg);
        if (msg.t === 'beat') arena.live.beat(msg);
        if (msg.t === 'cut' || msg.t === 'landed' || msg.t === 'standing') arena.live.tell(msg);
        if (msg.t === 'notice') onNotice(msg.message);
        if (msg.t === 'error') {
          pendingName = null;
          setError(msg.message);
          setMode('join');
        }
        if (msg.t === 'bye') { saved = null; store.set(code, null); setView(null); setMode('join'); }
        if (msg.t === 'replaced') { net.stop(); setMode('replaced'); }
      },
    });
  }

  useEffect(() => {
    if (initialRoom) connectRoom(initialRoom);
  }, []);

  if (mode === 'replaced') return html`<main class="screen centre"><h1>${u ? u.playingAnotherTab : 'Playing in another tab'}</h1><p>${u ? u.closeOrReload : 'Close this one, or reload to play here.'}</p></main>`;
  if (mode === 'notfound') return html`<main class="screen centre">
    <h1>${u ? u.roomNotFoundTitle : 'Room not found'}</h1>
    <p>${u ? u.roomNotFoundBody : 'That party room may have ended, or the code might be mistyped.'}</p>
    <a class="primary" href="/">${u ? u.enterRoomCodeBtn : 'Enter a Room Code'}</a>
  </main>`;
  if (mode === 'join') return html`<${Join} roomCode=${roomCode} error=${error} onEnterRoom=${(code, name) => { setRoomCode(code); setMode('loading'); connectRoom(code, name); }} />`;
  if (!view) return html`<main class="screen centre"><h1>${BRAND_TITLE}</h1></main>`;
  // Hide the captain's buttons while thumbs are busy. The big screen still has them.
  const { type, phase } = view.scene;
  const reflexPad = ['race', 'snow', 'slice', 'flick', 'duel', 'tug'].includes(type) && phase !== 'results';
  const running = reflexPad || (type === 'wordle' && phase === 'play' && view.scene.mine && !view.scene.mine.done) || (type === 'charades' && phase === 'act') || (type === 'sketch' && phase === 'draw') || (type === 'trivia' && phase === 'play' && view.scene.mine && !view.scene.mine.done);
  return html`<div class="shell">
    ${!reflexPad && html`<${LangSwitch} />`}
    <${Screen} view=${view} key=${view.scene.type + (view.scene.phase === 'results')} />
    ${view.controls.length > 0 && !running && html`<footer class="controls"><small>${u ? u.youRunShow : 'You run the show'}</small><div>${view.controls.map((c) => html`<button data-action=${c.do} class=${c.quiet ? 'quiet' : 'primary'} onClick=${() => net.send({ t: 'control', do: c.do, sceneId: view.sceneId })}>${tControl(c.label)}</button>`)}</div></footer>`}
    ${!online && html`<div class="offline">${u ? u.reconnecting : 'Reconnecting'}</div>`}
  </div>`;
}
render(html`<${App} />`, document.getElementById('app'));
