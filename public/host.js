import { MAX_PLAYERS } from '/room-limits.js';
import { unlockCues } from '/picture-audio.js';
import { pictureScene, PictureScreen } from '/picture-games.js';
import { html, render, useState, useEffect, useRef } from '/vendor/preact.js';
import { dressPage, knit, knitCanvas } from '/knit.js';
import { BRAND_TITLE, Slogan, PartyLights, fetchApi, roomFromLocation, savedHost, rememberHost, forgetHost, connect, syncClock, useSeconds, useTVPage, Timer, Knit, Person, Steps, ModePicker, RULES, byId, list, resultLines, Tiles, clock, ordinal, Art, keepFresh } from '/shared.js';
import { live, Snow, SnowResults, Duel, DuelResults, Tug, TugResults } from '/arena-tv.js';
import { Slice, SliceResults, Flick, FlickResults } from '/swipe-tv.js';
import { PresentTV } from '/present-tv.js';
import { PresentAudio } from '/present-audio.js';
import { WhispersTV } from '/whispers-tv.js';
import { RescueTV } from '/rescue-tv.js';
import { ClueTV } from '/bible.js';
import { findMode } from '/modes.js';
import { ScreenSharing, ScreenJoin, ScreenBadge } from '/room-screens.js';
import { JoesTV } from '/joes.js';
import { unlockSound, soundOn, startSong, stopSong, sfx, speak, hush } from '/sound.js';

dressPage();
let paintRace = () => {};
let net;

let tvAuthenticated = false;
let tvWakeLock;
let requestingWake = false;
async function keepTVAwake() {
  if (!tvAuthenticated || document.hidden || requestingWake || tvWakeLock?.released === false || !navigator.wakeLock?.request) return;
  requestingWake = true;
  try {
    const lock = await navigator.wakeLock.request('screen');
    if (!tvAuthenticated) { await lock.release(); return; }
    tvWakeLock = lock;
    lock.addEventListener('release', () => { if (tvWakeLock === lock) tvWakeLock = null; });
  } catch { /* unsupported or denied by the TV browser */ }
  finally { requestingWake = false; }
}
function setTVActive(active) {
  const becameActive = active && !tvAuthenticated;
  tvAuthenticated = active;
  if (becameActive) keepTVAwake();
  else if (!active) { tvWakeLock?.release().catch(() => {}); tvWakeLock = null; }
}

function Controls({ view }) {
  if (!view.controls.length) return null;
  return html`<footer class="controls">
    ${view.controls.map((c, i) => html`<button data-action=${c.do} aria-label=${c.label} class=${c.quiet ? 'quiet' : 'primary'} onClick=${() => net.send({ t: 'control', do: c.do, sceneId: view.sceneId })}>${c.label}${i === 0 && !c.quiet ? html`<kbd>space</kbd>` : ''}</button>`)}
  </footer>`;
}

function JoinCode({ links, roomCode }) {
  const code = links?.online;
  const hostDisplay = (links?.url || '').replace(/^https?:\/\//, '').replace(/\/join\/[A-Z]{4}$/, '');
  return html`<section class="patch join">
    ${roomCode && html`<p class="room-label">Room Code</p><div class="room-code" aria-label=${`Room code ${roomCode}`}>${roomCode}</div>`}
    ${code
      ? html`<svg viewBox=${`-2 -2 ${code.size + 4} ${code.size + 4}`} shape-rendering="crispEdges" role="img" aria-label="QR code to join"><path d=${code.path} /></svg>
        <h2>Scan to play</h2><p class="url">${hostDisplay || code.url.replace(/^https?:\/\//, '')}</p>`
      : html`<div class="qr-wait"><${Knit} name="snowflake" color="#8E1F2F" cls="spin" /></div><h2>Setting up room</h2>`}
  </section>`;
}

const adminKey = (code) => `samia-admin:${code}`;
const remembered = {
  get(code) { try { return JSON.parse(localStorage.getItem(adminKey(code))) ?? undefined; } catch { return undefined; } },
  set(code, v) { try { typeof v === 'string' ? localStorage.setItem(adminKey(code), JSON.stringify(v)) : localStorage.removeItem(adminKey(code)); } catch { /* private window */ } },
};
const setAdmin = (code, name) => { remembered.set(code, name); net.send({ t: 'admin', name }); };

/** Only the big screen can change this, and it stays put until the big screen changes it again. */
function AdminMenu({ view }) {
  const captain = view.players.find((p) => p.id === view.captainId);
  const away = typeof view.admin === 'string' && !view.players.some((p) => p.name.toLowerCase() === view.admin.toLowerCase());
  const value = view.admin === undefined ? 'auto' : view.admin === null ? 'none' : `=${captain?.name ?? view.admin}`;
  const change = (e) => { const v = e.target.value; setAdmin(view.roomCode, v === 'auto' ? undefined : v === 'none' ? null : v.slice(1)); e.target.blur(); };
  return html`<div class="hint admin"><label for="admin">Admin</label>
    <select id="admin" value=${value} onChange=${change}>
      <option value="auto" selected=${value === 'auto'}>First to join${view.admin === undefined && captain ? ` (${captain.name})` : ''}</option>
      ${view.players.map((p) => html`<option key=${p.id} value=${`=${p.name}`} selected=${value === `=${p.name}`}>${p.name}</option>`)}
      ${away && html`<option value=${`=${view.admin}`} selected>${view.admin} (not here yet)</option>`}
      <option value="none" selected=${value === 'none'}>Big screen only</option>
    </select><span>${view.admin === null ? 'Games start from here only.' : 'Pick one player from any home to run games.'}</span></div>`;
}

function Lobby({ view, onLeave }) {
  const players = [...view.players].sort((a, b) => b.score - a.score);
  const scored = players.some((p) => p.score > 0);
  const [expanded, setExpanded] = useState(false);
  const page = useTVPage(view, players, 20, 6500);
  const large = players.length > 24 || expanded;
  const visible = expanded ? players : page.items;
  return html`<main class="lobby">
    <header>
      <${PartyLights} compact=${true} />
      <h1>${BRAND_TITLE}</h1>
      <${Slogan} />
      ${view.screenOnly ? html`<${ScreenBadge} onLeave=${onLeave} />` : html`<${ScreenSharing} view=${view} send=${msg => net.send(msg)} />`}
    </header>
    <${JoinCode} links=${view.links} roomCode=${view.roomCode} />
    <section class=${`patch guests${large ? ' large-roster' : ''}${expanded ? ' show-all' : ''}`} data-roster-size=${players.length}>
      <div class="guests-top"><h2>${players.length ? (scored ? 'Scores' : large ? 'Players' : `${players.length} at the party`) : 'Waiting for the first guest'}</h2>
        ${large && html`<span class="roster-count">${players.length} / ${MAX_PLAYERS} players</span>
          ${!expanded && html`<span class="roster-range">Showing ${page.start + 1}–${page.start + visible.length}</span>`}
          ${!view.screenOnly && html`<button class="roster-toggle" aria-pressed=${expanded} onClick=${() => setExpanded(!expanded)}>${expanded ? 'Auto pages' : 'Show all players'}</button>`}`}
        ${players.length > 0 && view.saveStatus && html`<span class=${`save-status ${view.saveStatus}`} role="status">${view.saveStatus === 'saved' ? 'Scores saved' : view.saveStatus === 'saving' ? 'Saving scores…' : view.saveStatus === 'conflict' ? 'Reopen this TV to save' : 'Retrying score save…'}</span>`}
        ${!view.screenOnly && scored && html`<button class="primary crown" onClick=${() => net.send({ t: 'control', do: 'finale', sceneId: view.sceneId })}>Crown the winner</button>`}</div>
      ${players.length > 0 && html`<ul class=${players.length > 12 || large ? 'many' : ''}>${visible.map((p) => html`<li key=${p.id} class=${p.connected ? '' : 'away'}>
        <${Person} p=${p} />
        ${scored && html`<b>${p.score}</b>`}
        ${!view.screenOnly && html`<button class="kick" title=${`Remove ${p.name}`} aria-label=${`Remove ${p.name}`} onClick=${() => confirm(`Remove ${p.name}?`) && net.send({ t: 'kick', id: p.id })}>×</button>`}
      </li>`)}</ul>`}
      ${view.screenOnly
        ? html`<p class="hint admin">${view.captainId ? `Game admin · ${byId(view)(view.captainId).name}` : 'The main TV controls the game.'}</p>`
        : html`<${AdminMenu} view=${view} />`}
    </section>
    <nav class="games">
      ${view.games.map((g) => {
        const label = html`<${Knit} name=${RULES[g.id].icon} color="#8E1F2F" /><span><strong>${g.title}</strong>${!g.ready && html`<small>Needs ${g.min} players</small>`}</span>`;
        return view.screenOnly ? html`<div class="game" data-game=${g.id} key=${g.id}>${label}</div>`
          : html`<button class="game" data-game=${g.id} key=${g.id} disabled=${!g.ready} onClick=${() => net.send({ t: 'control', do: 'start', game: g.id, sceneId: view.sceneId })}>${label}</button>`;
      })}
    </nav>
  </main>`;
}

const Intro = ({ view }) => html`<main class=${view.scene.mode ? 'intro has-modes' : 'intro'}>
  <${Knit} name=${RULES[view.scene.game].icon} color="#F7ECD6" cls="hero" />
  <div><h1>${RULES[view.scene.game].title}</h1><section class="patch"><${Steps} game=${view.scene.game} /></section>
    <${ModePicker} view=${view} send=${(msg) => net.send(msg)} /></div>
</main>`;

function Countdown({ endsAt }) {
  const left = Math.min(3, useSeconds(endsAt));
  useEffect(() => { sfx.tick(); }, [left]);
  return html`<div class="big-count" key=${left}>${left || 'Go'}</div>`;
}

// Keep the familiar small-room layouts, and show readable synchronized pages for large rooms.
const ClassicPageNote = ({ page, label = 'Players' }) => page.pages > 1 && html`<p class="classic-page-note">${label} ${page.start + 1}–${page.start + page.items.length} · Page ${page.page + 1} of ${page.pages} · Auto-changing</p>`;
const classicLarge = ({ players, scene }) => players.length > 24 || scene.order?.length > 24 ||
  scene.ranking?.length > 24 || scene.teams?.some(team => team.ids?.length > 12);

// A single canvas paints every runner, including all 50 simultaneous miniature lanes.
function drawRace(track, runners, live) {
  const canvas = track.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const scale = Math.min(2, devicePixelRatio || 1);
  const at = new Map();
  let lanes = [];
  const measure = () => {
    canvas.width = track.clientWidth * scale;
    canvas.height = track.clientHeight * scale;
    const compact = track.classList.contains('crowd-track');
    const finish = compact ? 0 : track.querySelector('.finish').offsetLeft;
    lanes = [...track.querySelectorAll('.lane')].map((el, i) => {
      const runnerHeight = compact ? Math.max(12, el.offsetHeight - 21) : el.offsetHeight * .94;
      const stitchSize = (runnerHeight * scale) / 12.3;
      const [run, stride, caught] = [['huskyA', runners[i].color], ['huskyB', runners[i].color], ['huskyA', '#5b5353']].map(([name, color]) => knitCanvas(name, color, stitchSize));
      return { id: runners[i].id, left: el.offsetLeft * scale, top: (el.offsetTop + (compact ? 20 : el.offsetHeight * 0.03)) * scale, run, stride, caught, length: Math.max(0, (compact ? el.clientWidth - 8 : finish - el.offsetLeft) * scale - run.width) };
    });
  };
  const watcher = new ResizeObserver(measure);
  watcher.observe(track);
  measure();
  let frame;
  let last = performance.now();
  const draw = (now) => {
    const ease = 1 - Math.exp(-(now - last) / 80);
    last = now;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    lanes.forEach((lane, i) => {
      const [target, flinched] = live.progress[lane.id] ?? [0, 0];
      const from = at.get(lane.id) ?? 0;
      const to = from + (target - from) * ease;
      at.set(lane.id, to);
      const moving = Math.abs(target - from) > 0.15;
      const sprite = flinched ? lane.caught : moving && Math.floor(now / 130 + i * 0.5) % 2 ? lane.stride : lane.run;
      ctx.drawImage(sprite, Math.round(lane.left + Math.min(1, to / live.goal) * lane.length), Math.round(lane.top));
    });
    frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);
  return () => { cancelAnimationFrame(frame); watcher.disconnect(); };
}

function Race({ view }) {
  const s = view.scene;
  const who = byId(view);
  const track = useRef();
  const live = useRef({ progress: s.progress, goal: s.goal });
  live.current.progress = s.progress;
  live.current.goal = s.goal;
  useEffect(() => {
    paintRace = (progress) => {
      live.current.progress = progress;
      for (const el of track.current.querySelectorAll('.lane')) el.classList.toggle('flinched', !!progress[el.dataset.id]?.[1]);
    };
    const stop = drawRace(track.current, s.runners.map(who), live.current);
    return () => { paintRace = () => {}; stop(); };
  }, [s.runners.join(',')]);
  useEffect(() => {
    if (s.phase !== 'run') return;
    if (s.frozen) { stopSong(); sfx.freeze(); } else startSong();
  }, [s.phase, s.frozen]);
  useEffect(() => () => stopSong({ rewind: true }), []);
  return html`<main class=${`race ${classicLarge(view) ? 'classic-large crowd-race' : ''} ${s.frozen ? 'frozen' : ''} ${s.phase}`}>
    <header><h1>${s.phase === 'countdown' ? 'Thumbs ready' : s.frozen ? 'Freeze!' : 'Run!'}</h1></header>
    <div class=${classicLarge(view) ? "track crowd-track" : "track"} ref=${track} style=${`--lanes:${s.runners.length};--race-rows:${Math.ceil(s.runners.length / 5)}`}>
      ${s.runners.map((id) => html`<div class="lane" key=${id} data-id=${id}><span class="lane-name">${who(id).name}</span>${classicLarge(view) && html`<span class="lane-finish" aria-hidden="true"></span>`}</div>`)}
      <div class="finish"></div>
      <canvas></canvas>
    </div>
    <img class="santa" src=${knit('santa', '#D8263C', 20)} alt="" />
    ${s.phase === 'countdown' && html`<${Countdown} endsAt=${s.endsAt} />`}
  </main>`;
}

function RaceResults({ view }) {
  const who = byId(view);
  useEffect(() => sfx.reveal(), []);
  const [first] = view.scene.ranking;
  const page = useTVPage(view, view.scene.ranking, 16, 8000);
  return html`<main class=${`split ${classicLarge(view) ? "classic-large" : ""}`}>
    <div class="shout"><${Knit} name="huskyA" color=${who(first.id).color} cls="hero" /><h1>${who(first.id).name} wins</h1></div>
    <section class="patch"><${ClassicPageNote} page=${page} label="Places" /><ol style=${`counter-reset:r ${page.start}`} class=${`ranking ${view.players.length > 12 ? 'many' : ''}`}>${page.items.map((r) => html`<li key=${r.id}><${Person} p=${who(r.id)} />
      <small>${r.seconds ? `${r.seconds.toFixed(1)}s` : 'Still running'}${r.flinches ? `, caught ${r.flinches}×` : ''}</small><b>+${r.points}</b></li>`)}</ol></section>
  </main>`;
}

function Impostor({ view }) {
  const s = view.scene;
  const who = byId(view);
  useEffect(() => { if (s.phase === 'guess') sfx.sting(); if (s.phase === 'result') sfx.reveal(); if (s.phase === 'clues') sfx.join(); }, [s.phase, s.turn]);
  const votePage = useTVPage(view, s.accusations || [], 8, 8000);
  const orderStart = classicLarge(view) ? Math.floor((s.turn % s.order.length) / 16) * 16 : 0;
  const order = classicLarge(view) ? s.order.slice(orderStart, orderStart + 16) : s.order;
  const here = s.order.filter((id) => who(id).connected);
  const kicker = html`<p class="kicker">Round ${s.round} of ${s.rounds}. ${s.category}</p>`;
  if (s.phase === 'deal') return html`<main class="middle">${kicker}<h1>Check your phone. Hide your screen.</h1>
    <div class="waiting"><p>${s.ready.length} of ${here.length} ready</p></div></main>`;
  if (s.phase === 'clues') {
    const lap = Math.floor(s.turn / s.order.length);
    return html`<main class=${`split ${classicLarge(view) ? "classic-large" : ""}`}>
      <div class="shout">${kicker}<${Knit} name=${who(s.turns[s.turn]).motif} color="#F7ECD6" cls="hero" /><h1>${who(s.turns[s.turn]).name}, say your clue</h1></div>
      <section class="patch"><h2>${s.turns.length > s.order.length ? `Lap ${lap + 1} of 2` : 'Clue order'}</h2>${classicLarge(view) && html`<p class="classic-page-note">Clue order ${orderStart + 1}–${Math.min(orderStart + 16, s.order.length)} of ${s.order.length} · Following the speaker</p>`}<ol class=${`order ${s.order.length > 12 ? 'many' : ''}`}>${order.map((id, j) => {
        const i = orderStart + j;
        const at = s.turn % s.order.length;
        return html`<li key=${id} class=${i === at ? 'now' : i < at ? 'done' : ''}><${Person} p=${who(id)} /></li>`;
      })}</ol></section></main>`;
  }
  if (s.phase === 'discuss' || s.phase === 'vote') return html`<main class="middle">${kicker}
    <h1>${s.phase === 'discuss' ? 'Argue. Who is faking it?' : 'Vote for the impostor'}</h1>
    <div class="waiting"><${Timer} endsAt=${s.endsAt} />${s.phase === 'vote' && html`<p>${s.voted.length} of ${here.length} votes in</p>`}</div></main>`;
  const votes = html`<${ClassicPageNote} page=${votePage} label="Accusations" /><ul class="accuse">${(classicLarge(view) ? votePage.items : s.accusations.slice(0, 4)).map((a) => html`<li key=${a.id}><${Person} p=${who(a.id)} /><small>blamed by ${a.voters.length > 3 ? `${a.voters.length} people` : list(a.voters.map((v) => who(v).name))}</small></li>`)}</ul>`;
  if (s.phase === 'guess') return html`<main class="split">
    <div class="shout">${kicker}<h1>${who(s.impostorId).name} is the impostor</h1><div class="waiting"><${Timer} endsAt=${s.endsAt} /><p>One guess at the word</p></div></div>
    <section class="patch"><ul class="words">${s.words.map((w) => html`<li>${w}</li>`)}</ul></section></main>`;
  const [title, line] = resultLines(s, who);
  return html`<main class=${`split ${classicLarge(view) ? "classic-large" : ""}`}>
    <div class="shout">${kicker}<${Knit} name=${who(s.impostorId).motif} color="#F7ECD6" cls="hero" /><h1>${title}</h1><p>${line}</p></div>
    <section class="patch"><h2>The word was ${s.word}</h2>${votes}</section></main>`;
}

function WordleRace({ view }) {
  const s = view.scene;
  const who = byId(view);
  const over = s.phase === 'result';
  useEffect(() => { if (s.solved && !over) sfx.join(); }, [s.solved]);
  useEffect(() => { if (over) sfx.reveal(); }, [over]);

  const first = over && s.ranking[0]?.place ? s.ranking[0] : null;
  const boards = over ? s.ranking.map((r) => s.boards.find((b) => b.id === r.id)).filter(Boolean) : s.boards;
  const page = useTVPage(view, boards, 12, 8000);
  const n = page.items.length;
  const cols = n <= 6 ? n : n <= 12 ? 6 : 8;
  return html`<main class=${`wordle-tv ${classicLarge(view) ? 'classic-large' : ''}`}>
    <header><div><p class="kicker">Word ${s.round} of ${s.rounds}</p>
      <h1>${over ? (first ? `${who(first.id).name} got it first in ${clock(first.seconds)}` : 'Nobody got it') : s.solved ? `${s.solved} solved it so far` : 'First to solve it wins'}</h1></div>
      ${over ? html`<${Tiles} word=${s.answer} marks="ggggg" cls="answer" />` : html`<p class="count">${s.finished} of ${s.racing} finished</p>`}</header>
    <${ClassicPageNote} page=${page} />
    <div class="boards" style=${`--cols:${cols};--rows:${Math.ceil(n / cols)}`}>
      ${page.items.map((b) => html`<figure class=${`mini ${b.place === 1 ? 'first' : b.done && !b.place ? 'out' : ''}`} key=${b.id}>
        <div>${[0, 1, 2, 3, 4, 5].map((i) => html`<${Tiles} key=${i} marks=${b.rows[i]?.marks} word=${b.rows[i]?.word} />`)}</div>
        <figcaption>${who(b.id).name}${b.place ? html` <b>${ordinal(b.place)}</b>` : b.done ? html` <b>out</b>` : ''}</figcaption></figure>`)}
    </div>
  </main>`;
}

function Trivia({ view }) {
  const s = view.scene;
  const who = byId(view);
  const over = s.phase === 'results';
  useEffect(() => { if (!over && s.finished) sfx.join(); }, [s.finished]);
  useEffect(() => { if (over) { sfx.reveal(); if (s.toughest) speak(`The toughest question was: ${s.toughest.q} The answer: ${s.toughest.answer}.`); } }, [over]);
  useEffect(() => hush, []);
  const page = useTVPage(view, over ? s.ranking : s.board, 16, 8000);
  if (!over) return html`<main class=${`wordle-tv pace ${classicLarge(view) ? 'classic-large' : ''}`}><header><div><p class="kicker">Bible Trivia · ${findMode('trivia', s.mode).title}</p><h1>Go at your own pace</h1></div><p class="count">${s.finished} of ${s.racing} finished</p></header>
    <${ClassicPageNote} page=${page} />
    <ul class=${`tracks ${page.items.length > 8 ? 'two' : ''}`} style=${`--rows:${Math.ceil(page.items.length / (page.items.length > 8 ? 2 : 1))}`}>${page.items.map((b) => html`<li key=${b.id} class=${b.at >= s.total ? 'home' : ''}>
      <${Person} p=${who(b.id)} /><span class="pips">${Array.from({ length: s.total }, (_, i) => html`<i key=${i} class=${b.marks[i] === undefined ? '' : b.marks[i] ? 'yes' : 'no'}></i>`)}</span><b>${b.marks.filter(Boolean).length}</b></li>`)}</ul></main>`;
  const best = s.ranking[0]?.right ?? 0;
  const top = s.ranking.filter((r) => r.right === best);
  return html`<main class=${`split ${classicLarge(view) ? "classic-large" : ""}`}><div class="shout"><p class="kicker">Bible Trivia · ${findMode('trivia', s.mode).title}</p>
      <h1>${!best ? 'Try another round!' : top.length > 2 ? `${top.length}-way tie on ${best}` : top.length > 1 ? `${list(top.map((r) => who(r.id).name))} tie` : `${who(top[0].id).name} wins`}</h1>
      ${s.toughest ? html`<section class="patch tough"><h2>Toughest question</h2><p>${s.toughest.q}</p><p><b>${s.toughest.answer}</b></p><small>${s.toughest.ref}. ${s.toughest.right ? `${s.toughest.right} of ${s.toughest.asked} got it.` : 'Nobody got it.'}${s.toughest.note ? ` ${s.toughest.note}` : ''}</small></section>` : html`<p>Not one wrong answer in the room.</p>`}</div>
    <section class="patch"><${ClassicPageNote} page=${page} label="Places" /><ol style=${`counter-reset:r ${page.start}`} class=${`ranking ${s.ranking.length > 12 ? 'many' : ''}`}>${page.items.map((r) => html`<li key=${r.id}><${Person} p=${who(r.id)} /><small>+${r.points}</small><b>${r.right} of ${s.total}</b></li>`)}</ol></section></main>`;
}

function Sketch({ view }) {
  const s = view.scene;
  const who = byId(view);
  useEffect(() => { if (s.phase !== 'draw') sfx.reveal(); }, [s.phase]);
  const large = classicLarge(view);
  const artPage = useTVPage(view, s.phase === 'draw' ? s.artists : s.phase === 'vote' ? s.show : s.ranking, s.phase === 'draw' ? 20 : 12, 10000);
  const kicker = html`<p class="kicker">Drawing ${s.round} of ${s.rounds}</p>`;
  if (large && s.phase === 'draw') return html`<main class="middle sketching classic-large">${kicker}<h1 class=${s.prompt.length > 34 ? 'long' : ''}><small>Everybody draw</small>${s.prompt}</h1>
    <div class="waiting"><${Timer} endsAt=${s.endsAt} /><p>${s.finished.length} of ${s.artists.filter(id => who(id).connected).length} finished</p></div>
    <${ClassicPageNote} page=${artPage} /><ul class="classic-artists">${artPage.items.map(id => html`<li key=${id} class=${s.finished.includes(id) ? 'done' : ''}><${Person} p=${who(id)} /><b>${s.finished.includes(id) ? '✓' : '…'}</b></li>`)}</ul></main>`;
  if (large && s.phase !== 'draw') {
    const winners = (s.ranking || []).filter(r => (s.winners || []).includes(r.art));
    const headline = s.phase === 'vote' ? s.prompt : !s.ranking.length ? 'Nobody drew a thing' : !winners.length ? 'Nobody voted' : winners.length > 1 ? `${winners.length}-way tie` : `${who(winners[0].artist).name} wins`;
    return html`<main class="wordle-tv hang classic-large classic-sketch"><header><div>${kicker}<h1>${headline}</h1></div>${s.phase === 'vote' && html`<div class="waiting"><p>${s.voted} of ${s.voters} voted</p><${Timer} endsAt=${s.endsAt} /></div>`}</header>
      <${ClassicPageNote} page=${artPage} label="Drawings" /><div class=${`gallery ${s.phase === 'vote' ? '' : 'named'}`} style=${`--cols:6;--rows:${Math.ceil(artPage.items.length / 6)}`}>
      ${artPage.items.map((item, i) => {
        const art = s.phase === 'vote' ? item : item.art;
        return html`<figure key=${art}><div class=${`frame ${(s.winners || []).includes(art) ? 'gold' : ''}`}><${Art} art=${art} room=${view.roomCode} /><b>${s.phase === 'vote' ? artPage.start + i + 1 : `${item.votes} ${item.votes === 1 ? 'vote' : 'votes'}`}</b></div>${s.phase !== 'vote' && html`<figcaption>${who(item.artist).name} · +${s.gains?.[item.artist] || 0}</figcaption>`}</figure>`;
      })}</div></main>`;
  }
  if (s.phase === 'draw') return html`<main class="middle sketching">${kicker}<h1 class=${s.prompt.length > 34 ? 'long' : ''}><small>Everybody draw</small> ${s.prompt}</h1>
    <div class="waiting"><${Timer} endsAt=${s.endsAt} /><p>${s.finished.length} of ${s.artists.filter((id) => who(id).connected).length} finished</p></div>
    <ul class="artists">${s.artists.map((id) => html`<li key=${id} class=${s.finished.includes(id) ? 'done' : ''}><${Knit} name=${who(id).motif} color="#F7ECD6" /></li>`)}</ul></main>`;
  const grid = (n, wide) => { const cols = wide ? (n <= 4 ? n : n <= 6 ? 3 : n <= 8 ? 4 : n <= 10 ? 5 : n <= 18 ? 6 : n <= 21 ? 7 : 8) : Math.max(2, Math.ceil(Math.sqrt(n))); return `--cols:${cols};--rows:${Math.ceil(n / cols)}`; };
  if (s.phase === 'vote') return html`<main class="wordle-tv hang"><header><div>${kicker}<h1>${s.prompt}</h1></div><div class="waiting"><p>${s.voted} of ${s.voters} voted</p><${Timer} endsAt=${s.endsAt} /></div></header>
    <div class="gallery" style=${grid(s.show.length, true)}>${s.show.map((art, i) => html`<figure key=${art}><div class="frame"><${Art} art=${art} room=${view.roomCode} /><b>${i + 1}</b></div></figure>`)}</div></main>`;
  const top = s.ranking.filter((r) => s.winners.includes(r.art));
  const rest = s.ranking.filter((r) => !s.winners.includes(r.art));
  const names = list(top.map((r) => who(r.artist).name));
  return html`<main class=${`split podium ${rest.length ? '' : 'solo'}`}><div class="shout">${kicker}
      <h1>${!s.ranking.length ? 'Nobody drew a thing' : !top.length ? 'Nobody voted' : top.length > 2 ? `${top.length}-way tie` : top.length > 1 ? `${names} tie` : `${names} wins`}</h1>
      ${top.length > 0 && html`<div class=${`gallery ${top.length > 1 ? 'named' : ''}`} style=${top.length < 3 ? `--cols:${top.length};--rows:1` : grid(top.length, false)}>${top.map((r) => html`<figure key=${r.art}><div class="frame gold"><${Art} art=${r.art} room=${view.roomCode} />${r.votes > 0 && html`<b>${r.votes}${top.length > 2 ? '' : r.votes === 1 ? ' vote' : ' votes'}</b>`}</div>${top.length > 1 && html`<figcaption>${who(r.artist).name}</figcaption>`}</figure>`)}</div>`}</div>
    ${rest.length > 0 && html`<div class="gallery named" style=${grid(rest.length, false)}>${rest.map((r) => html`<figure key=${r.art}><div class="frame"><${Art} art=${r.art} room=${view.roomCode} />${r.votes > 0 && html`<b>${r.votes}</b>`}</div><figcaption>${who(r.artist).name}</figcaption></figure>`)}</div>`}
  </main>`;
}

function ClassicTeamRoster({ view, t, i, who }) {
  const page = useTVPage(view, t.ids, 10, 8000);
  const s = view.scene;
  return html`<div class=${s.team === i ? 'up' : ''}>${t.name && html`<h2>${t.name} <b>${t.total}</b></h2>`}<${ClassicPageNote} page=${page} /><ul class="order tight">${page.items.map(id => html`<li key=${id} class=${id === s.guesserId ? 'now' : ''}><${Person} p=${who(id)} /></li>`)}</ul></div>`;
}
const TeamLists = ({ s, who, view }) => classicLarge(view) ? html`<div class=${`teams classic-teams ${s.teams.length > 1 ? 'two' : ''}`}>${s.teams.map((t, i) => html`<${ClassicTeamRoster} key=${i} view=${view} t=${t} i=${i} who=${who} />`)}</div>` : html`<div class=${`teams ${s.teams.length > 1 ? 'two' : ''}`}>${s.teams.map((t, i) => html`<div class=${s.team === i ? 'up' : ''}>
  ${t.name && html`<h2>${t.name} <b>${t.total}</b></h2>`}<ul class=${`order ${t.ids.length > 8 ? 'tight' : ''}`}>${t.ids.map((id) => html`<li key=${id} class=${id === s.guesserId ? 'now' : ''}><${Person} p=${who(id)} /></li>`)}</ul></div>`)}</div>`;

function Charades({ view }) {
  const s = view.scene;
  const who = byId(view);
  const callPage = useTVPage(view, s.calls || [], 16, 8000);
  const guesser = who(s.guesserId).name;
  const left = useSeconds(s.phase === 'act' ? s.endsAt : null);
  useEffect(() => { if (s.phase === 'act' && s.right) sfx.join(); }, [s.right]);
  useEffect(() => { if (left !== null && left <= 5) sfx.tick(); }, [left]);
  useEffect(() => { if (s.phase === 'act') sfx.go(); if (s.phase === 'tally') sfx.reveal(); }, [s.phase]);
  const team = s.teams[s.team].name;
  const kicker = html`<p class="kicker">Turn ${s.round} of ${s.rounds}${team ? `. ${team}` : ''}</p>`;
  if (s.phase === 'act') return html`<main class="middle acting">${kicker}<h1>${guesser} is guessing</h1>
    <div class="waiting"><${Timer} endsAt=${s.endsAt} /><p><strong>${s.right}</strong> right</p></div>
    <p class="note">Actors, the word is on your phones. No talking.</p></main>`;
  if (s.phase === 'ready') return html`<main class=${`split ${classicLarge(view) ? "classic-large" : ""}`}><div class="shout">${kicker}<${Knit} name=${who(s.guesserId).motif} color="#F7ECD6" cls="hero" />
      <h1>${guesser} guesses</h1><p>${team ? `The rest of ${team}` : 'Everyone else'}, stand up where ${guesser} can see you.</p></div>
    <section class="patch"><${TeamLists} s=${s} who=${who} view=${view} /></section></main>`;
  const calls = classicLarge(view) ? callPage.items : s.calls.slice(0, 16);
  return html`<main class="split"><div class="shout">${kicker}
      <h1>${s.winner !== null ? `${s.teams[s.winner].name} wins ${Math.max(...s.teams.map((t) => t.total))} to ${Math.min(...s.teams.map((t) => t.total))}` : `${guesser} got ${s.right}`}</h1>
      <p>${s.winner !== null ? 'Everyone on the team takes a 200 point bonus.' : s.teams.length > 1 ? s.teams.map((t) => `${t.name} ${t.total}`).join(', ') : s.right ? 'Nice acting.' : 'Rough crowd.'}</p></div>
    <section class="patch"><h2>${calls.length ? 'The words' : 'No words called'}</h2><${ClassicPageNote} page=${callPage} label="Words" /><ul class=${`called ${calls.length > 8 ? 'two' : ''}`}>${calls.map((c) => html`<li class=${c.got ? '' : 'skipped'}><span>${c.word}</span><small>${c.got ? 'Got it' : 'Skipped'}</small></li>`)}</ul></section></main>`;
}

function Finale({ view }) {
  const who = byId(view);
  useEffect(() => { sfx.reveal(); startSong(); return () => stopSong({ rewind: true }); }, []);
  const ranked = [...view.players].sort((a, b) => b.score - a.score);
  const page = useTVPage(view, ranked, 16, 8000);
  return html`<main class=${`split finale ${classicLarge(view) ? "classic-large" : ""}`}>
    <div class="shout"><${Knit} name=${ranked[0]?.motif} color="#E8B23A" cls="hero" /><h1>${ranked[0]?.name} wins Christmas</h1>
    </div>
    <section class="patch"><${ClassicPageNote} page=${page} label="Places" /><ol style=${`counter-reset:r ${page.start}`} class=${`ranking ${view.players.length > 12 ? 'many' : ''}`}>${page.items.map((p) => html`<li key=${p.id}><${Person} p=${p} /><b>${p.score}</b></li>`)}</ol></section>
    <ul class="awards">${view.scene.awards.map((a) => html`<li><b>${a.title}</b><strong>${who(a.id).name}</strong><small>${a.line}</small></li>`)}</ul>
  </main>`;
}

function Screen({ view, sound, onLeave }) {
  const { type, phase } = view.scene;
  const send = view.screenOnly ? () => {} : msg => net.send(msg);
  if (pictureScene(view.scene)) return html`<${PictureScreen} view=${view} send=${send} sound=${sound} />`;
  if (type === 'whispers') return html`<${WhispersTV} view=${view} sound=${sound} send=${send} />`;
  if (type === 'clues') return html`<${ClueTV} view=${view} sound=${sound} />`;
  if (type === 'rescue') return html`<${RescueTV} view=${view} sound=${sound} send=${send} />`;
  if (type === 'present') return html`<${PresentTV} view=${view} sound=${sound} /><${PresentAudio} view=${view} sound=${sound} />`;
  if (type === 'joes') return html`<${JoesTV} view=${view} sound=${sound} />`;
  if (type === 'intro') return html`<${Intro} view=${view} />`;
  if (type === 'race') return phase === 'results' ? html`<${RaceResults} view=${view} />` : html`<${Race} view=${view} />`;
  if (type === 'impostor') return html`<${Impostor} view=${view} />`;
  const done = phase === 'results';
  if (type === 'snow') return done ? html`<${SnowResults} view=${view} />` : html`<${Snow} view=${view} />`;
  if (type === 'slice') return done ? html`<${SliceResults} view=${view} />` : html`<${Slice} view=${view} />`;
  if (type === 'flick') return done ? html`<${FlickResults} view=${view} />` : html`<${Flick} view=${view} />`;
  if (type === 'duel') return done ? html`<${DuelResults} view=${view} />` : html`<${Duel} view=${view} />`;
  if (type === 'tug') return done ? html`<${TugResults} view=${view} />` : html`<${Tug} view=${view} />`;
  if (type === 'wordle') return html`<${WordleRace} view=${view} />`;
  if (type === 'trivia') return html`<${Trivia} view=${view} />`;
  if (type === 'sketch') return html`<${Sketch} view=${view} />`;
  if (type === 'charades') return html`<${Charades} view=${view} />`;
  if (type === 'finale') return html`<${Finale} view=${view} />`;
  return html`<${Lobby} view=${view} onLeave=${onLeave} />`;
}

function App() {
  const [view, setView] = useState(null);
  const [online, setOnline] = useState(true);
  const [status, setStatus] = useState('loading'); // loading | ready | moved | denied | notfound | error
  const [waking, setWaking] = useState(false);
  const [errMsg, setErrMsg] = useState('');
  const [roomCode, setRoomCode] = useState(() => roomFromLocation());
  const [sound, setSound] = useState(false);
  const latest = useRef();
  const createReq = useRef(null);
  latest.current = view;

  async function startFreshRoom() {
    createReq.current?.abort();
    const ctrl = new AbortController();
    createReq.current = ctrl;
    setStatus('loading');
    setWaking(false);
    setErrMsg('');
    try {
      const res = await fetchApi('/api/rooms', {
        method: 'POST',
        signal: ctrl.signal,
        onSlow: () => { if (createReq.current === ctrl) setWaking(true); },
      });
      const data = await res.json().catch(() => ({}));
      if (createReq.current !== ctrl) return;
      if (!res.ok || !data.code) throw new Error(data.error || 'Could not create a room.');
      try { sessionStorage.setItem(`samia-host:${data.code}`, data.hostKey); } catch { /* private window */ }
      createReq.current = null;
      setWaking(false);
      history.replaceState(null, '', `/host/${data.code}`);
      setRoomCode(data.code);
      connectHost(data.code, data.hostKey);
    } catch (err) {
      if (createReq.current !== ctrl || err?.name === 'AbortError') return;
      createReq.current = null;
      setWaking(false);
      setErrMsg(err.message || 'Could not connect to the game server.');
      setStatus('error');
    }
  }

  function connectHost(code, key) {
    net?.stop();
    let count = 0;
    let lastRemembered = 0;
    let backup = savedHost(code)?.backup;
    net = connect(`/ws?room=${encodeURIComponent(code)}&role=tv`, {
      onOpen: () => { lastRemembered = 0; net.send({ t: 'openTV', key, backup }); },
      onStatus: setOnline,
      onDenied: () => { setTVActive(false); forgetHost(code); setStatus('denied'); },
      onNotFound: () => { setTVActive(false); forgetHost(code); setStatus('notfound'); },
      onMessage: (msg) => {
        if (msg.t === 'replaced') {
          net.stop(); setTVActive(false); setView(null); setStatus('moved'); return;
        }
        if (msg.t === 'denied') { setTVActive(false); forgetHost(code); setStatus('denied'); net.stop(); return; }
        if (msg.t === 'missing' || msg.t === 'notfound') { setTVActive(false); forgetHost(code); setStatus('notfound'); net.stop(); return; }
        if (msg.t === 'tick') live.tick(msg);
        if (msg.t === 'race') paintRace(msg.progress);
        if (msg.t !== 'view') return;
        setTVActive(true);
        if (msg.backup || Date.now() - lastRemembered > 15 * 60_000) {
          backup = msg.backup ?? backup;
          rememberHost(code, key, backup);
          lastRemembered = Date.now();
        }
        keepFresh(msg.view.version);
        syncClock(msg.view.now);
        const savedAdmin = remembered.get(code);
        if (!('admin' in msg.view) && !msg.view.saveStatus && savedAdmin) net.send({ t: 'admin', name: savedAdmin });
        if (msg.view.players.length > count) sfx.join();
        count = msg.view.players.length;
        setStatus('ready');
        setView(msg.view);
      },
    });
  }

  useEffect(() => {
    const code = roomFromLocation();
    const urlKey = new URLSearchParams(location.hash.slice(1)).get('key') || new URLSearchParams(location.search).get('key') || '';
    if (!code) {
      startFreshRoom();
    } else {
      let key = urlKey;
      if (!key) {
        try { key = sessionStorage.getItem(`samia-host:${code}`) || savedHost(code)?.key || ''; } catch { key = savedHost(code)?.key || ''; }
      } else {
        try { sessionStorage.setItem(`samia-host:${code}`, key); } catch { /* private window */ }
      }
      if (urlKey) history.replaceState(null, '', `/host/${code}`);
      connectHost(code, key);
    }
    const unlock = () => {
      keepTVAwake();
      unlockCues();
      unlockSound().then(() => setSound(soundOn())).catch(() => setSound(false));
    };
    addEventListener('pointerdown', unlock);
    const onKey = (e) => {
      unlock();
      const v = latest.current;
      if (e.code !== 'Space' || e.repeat || !v?.controls.length || v.controls[0].quiet || e.target.closest?.('button')) return;
      e.preventDefault();
      net.send({ t: 'control', do: v.controls[0].do, sceneId: v.sceneId });
    };
    addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', keepTVAwake);
    return () => {
      removeEventListener('pointerdown', unlock);
      removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', keepTVAwake);
      createReq.current?.abort();
      createReq.current = null;
      net?.stop();
      setTVActive(false);
    };
  }, []);

  if (status === 'moved') return html`<main class="loading host-notice">
    <h1>Main TV opened in another tab</h1>
    <p>The game and scores are still there. This tab can join as an extra TV.</p>
    <div class="notice-actions">
      <a class="secondary" href=${`/screen#${roomCode}`}>Join on TV</a>
      <button class="quiet" onClick=${() => location.reload()}>Move controls back here</button>
    </div>
  </main>`;
  if (status === 'denied') return html`<main class="loading host-notice">
    <h1>Private big screen</h1>
    <p>Ask the main TV to approve this screen, or join as a player on your phone.</p>
    <div class="notice-actions">
      <button class="primary" onClick=${startFreshRoom}>Start a New Party</button>
      ${roomCode && html`<a class="secondary" href=${`/screen#${roomCode}`}>Join on TV</a>
        <a class="quiet" href=${`/join/${roomCode}`}>Join Room ${roomCode}</a>`}
    </div>
  </main>`;
  if (status === 'notfound') return html`<main class="loading host-notice">
    <h1>This party room ended</h1>
    <p>Rooms close automatically after everyone leaves.</p>
    <div class="notice-actions">
      <button class="primary" onClick=${startFreshRoom}>Start a New Party</button>
      <a class="quiet" href="/">Back to Home</a>
    </div>
  </main>`;
  if (status === 'error') return html`<main class="loading host-notice">
    <h1>Could not reach the party server</h1>
    <p>${errMsg}</p>
    <div class="notice-actions">
      <button class="primary" onClick=${startFreshRoom}>Try Again</button>
    </div>
  </main>`;
  if (!view) return html`<main class="loading">
    <h1>${BRAND_TITLE}</h1>
    ${waking && html`<p>Waking up the party server… this can take up to a minute the first time.</p>`}
  </main>`;
  return html`<div class=${`stage on-${view.scene.type}`}>
    <${Screen} view=${view} sound=${sound} key=${view.scene.type + (view.scene.phase === 'results')} />
    <${Controls} view=${view} />
    ${view.scene.type !== 'lobby' && view.screens?.pending && html`<${InGameApproval} key=${view.screens.pending.id} request=${view.screens.pending} />`}
    ${!sound && html`<button class="sound" onClick=${() => {}}>Turn sound on</button>`}
    ${!online && html`<div class="offline">Lost the connection. Trying again</div>`}
  </div>`;
}

function InGameApproval({ request }) {
  const remaining = useSeconds(request.expiresAt);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 350);
    return () => clearTimeout(timer);
  }, []);
  if (!remaining) return null;
  const respond = t => { setReady(false); net.send({ t, id: request.id }); };
  return html`<aside class="screen-in-game" role="group" aria-label="TV request">
    <span>Allow TV <b>${request.label}</b>?${request.waiting > 0 && ` · ${request.waiting} more waiting`}</span>
    <button class="secondary" disabled=${!ready} onClick=${() => respond('approveScreen')}>Allow TV</button>
    <button disabled=${!ready} onClick=${() => respond('declineScreen')}>Decline</button>
  </aside>`;
}

// Extra TVs have their own socket and a tab-scoped display seat. They never
// open the host flow, restore a host key, or send a game control.
const SCREEN_SEAT = 'samia-extra-screen';
function ExtraTV() {
  const [view, setView] = useState(null);
  const [busy, setBusy] = useState(false);
  const [online, setOnline] = useState(true);
  const [error, setError] = useState('');
  const [pending, setPending] = useState(null);
  const [sound, setSound] = useState(false);
  const [initialCode] = useState(() => /^#[A-Za-z]{4}$/.test(location.hash) ? location.hash.slice(1).toUpperCase() : '');
  const active = useRef(null);

  function leave(message = '', notify = false, keepSeat = false) {
    const current = active.current;
    active.current = null;
    clearTimeout(current?.timer);
    if (notify) current?.socket.send({ t: 'leaveScreen' });
    current?.socket.stop();
    if (!keepSeat) {
      try { sessionStorage.removeItem(SCREEN_SEAT); } catch { /* private browsing */ }
    }
    setTVActive(false);
    setPending(null); setBusy(false); setError(message); setView(null); setOnline(true);
  }

  function join(code, savedToken) {
    leave('', false, Boolean(savedToken));
    setBusy(true);
    const attempt = { token: savedToken };
    active.current = attempt;
    const fail = message => { if (active.current === attempt) leave(message); };
    attempt.timer = setTimeout(() => fail('Could not reach the party. Try again.'), 90_000);
    attempt.socket = connect('/ws?role=screen', {
      onOpen: () => {
        if (active.current !== attempt) return;
        attempt.socket.send(attempt.token
          ? { t: 'openScreen', roomCode: code, token: attempt.token }
          : { t: 'pairScreen', code });
      },
      onStatus: connected => { if (active.current === attempt) setOnline(connected); },
      onDenied: () => fail('Enter the room code to ask the main TV for approval.'),
      onNotFound: () => fail('This party has ended.'),
      onMessage: msg => {
        if (active.current !== attempt) return;
        if (msg.t === 'screenError') return fail(msg.message);
        if (msg.t === 'screenPending') {
          clearTimeout(attempt.timer);
          syncClock(msg.now);
          setPending(msg);
          // The server updates the position as each approval finishes.
          // Start the local fallback clock only on this TV's own turn.
          if (!msg.ahead) attempt.timer = setTimeout(() => fail('Approval timed out. Please try again.'), 125_000);
        }
        if (msg.t === 'screenWelcome') {
          attempt.token = msg.token;
          try { sessionStorage.setItem(SCREEN_SEAT, JSON.stringify({ code, token: msg.token })); } catch { /* can still reconnect in this tab */ }
        }
        if (msg.t === 'tick') live.tick(msg);
        if (msg.t === 'race') paintRace(msg.progress);
        if (msg.t !== 'view' || !msg.view.screenOnly) return;
        clearTimeout(attempt.timer);
        setTVActive(true);
        keepFresh(msg.view.version);
        syncClock(msg.view.now);
        setPending(null); setBusy(false); setView(msg.view);
      },
    });
  }

  useEffect(() => {
    document.title = `${BRAND_TITLE} — Join on TV`;
    if (location.hash) history.replaceState(null, '', '/screen');
    let seat;
    try { seat = JSON.parse(sessionStorage.getItem(SCREEN_SEAT)); } catch { /* no saved screen */ }
    if (seat?.code && seat.token && (!initialCode || seat.code === initialCode)) join(seat.code, seat.token);
    const unlock = () => {
      keepTVAwake();
      unlockCues();
      unlockSound().then(() => setSound(soundOn())).catch(() => setSound(false));
    };
    addEventListener('pointerdown', unlock);
    addEventListener('keydown', unlock);
    document.addEventListener('visibilitychange', keepTVAwake);
    return () => {
      removeEventListener('pointerdown', unlock);
      removeEventListener('keydown', unlock);
      document.removeEventListener('visibilitychange', keepTVAwake);
      clearTimeout(active.current?.timer);
      active.current?.socket.stop();
      active.current = null;
      setTVActive(false);
    };
  }, []);

  if (!view) return html`<${ScreenJoin} onConnect=${code => join(code)} error=${error} busy=${busy}
    initialCode=${initialCode} pending=${pending} onCancel=${() => leave()} />`;
  return html`<div class=${`stage extra-tv on-${view.scene.type}`}>
    <${Screen} view=${view} sound=${sound} onLeave=${() => leave('This TV has left the party.', true)}
      key=${view.scene.type + (view.scene.phase === 'results')} />
    ${!sound && html`<button class="sound">Turn sound on</button>`}
    ${!online && html`<div class="offline">Lost the connection. Trying again</div>`}
  </div>`;
}

render(/^\/screen\/?$/.test(location.pathname) ? html`<${ExtraTV} />` : html`<${App} />`, document.getElementById('app'));
