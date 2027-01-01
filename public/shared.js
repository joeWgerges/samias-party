import { html, useState, useEffect } from '/vendor/preact.js';
import { knit } from '/knit.js';
import { applyViewUpdate } from '/room-state.js';
import { PICTURE_GAMES } from '/picture-catalog.js';
import { MODES, findMode } from '/modes.js';

export const BRAND_TITLE = "Samia's Party";
export const BRAND_SLOGAN = 'Queena - Gracie - Valia - Joe wish you a Happy New Year!';

const NY_LIGHTS = ['#FFD166', '#FF6B6B', '#6EE7B7', '#60A5FA', '#F472B6', '#FDE047', '#FB923C', '#A78BFA'];
const GARLAND_BULBS = Array.from({ length: 18 }, (_, i) => ({
  color: NY_LIGHTS[i % NY_LIGHTS.length],
  delay: (i * 0.17).toFixed(2),
  dip: [0, 5, 8, 5, 0, 4, 8, 4, 0][i % 9],
}));

export function PartyLights({ compact = false } = {}) {
  return html`<div class=${`ny-garland${compact ? ' compact' : ''}`} aria-hidden="true">
    ${GARLAND_BULBS.map((b, i) => html`<span key=${i} class="ny-garland-drop" style=${`--dip:${b.dip}px`}>
      <i class="ny-garland-bulb" style=${`--c:${b.color};--d:${b.delay}s`}></i>
    </span>`)}
  </div>`;
}

export function Slogan({ showDanceFloor = false } = {}) {
  const [pop, setPop] = useState(0);
  const triggerPop = () => setPop((n) => n + 1);
  return html`<div class=${`slogan ny-wrap${showDanceFloor ? ' with-floor' : ''}`}>
    <div class=${`ny-banner${pop ? ' ny-popped' : ''}`} onClick=${triggerPop} title="Tap for a New Year sparkle!">
      <span class="ny-lights" aria-hidden="true">
        ${NY_LIGHTS.map((color, i) => html`<i key=${i} class="ny-bulb" style=${`--c:${color};--d:${(i * 0.2).toFixed(2)}s`}></i>`)}
      </span>
      <span class="ny-row">
        <span class="ny-popper ny-popper-l" aria-hidden="true"><${Knit} name="partyPopper" color="#E8B23A" /></span>
        <span class="ny-text">${BRAND_SLOGAN}</span>
        <span class="ny-popper ny-popper-r" aria-hidden="true"><${Knit} name="firework" color="#E8B23A" /></span>
      </span>
      <span key=${pop} class="ny-burst" aria-hidden="true">
        <i class="ny-spark s1">✦</i>
        <i class="ny-spark s2">★</i>
        <i class="ny-spark s3">✦</i>
        <i class="ny-spark s4">★</i>
        <i class="ny-spark s5">✦</i>
        <i class="ny-spark s6">★</i>
        <i class="ny-spark s7">✦</i>
        <i class="ny-spark s8">★</i>
      </span>
    </div>
    ${showDanceFloor && html`<div class="ny-dance-floor" aria-hidden="true" onClick=${triggerPop}>
      <span class="ny-floor-lights">
        <span class="ny-floor-light fl-1"></span>
        <span class="ny-floor-light fl-2"></span>
        <span class="ny-floor-light fl-3"></span>
      </span>
      <span class="ny-family">
        <span class="ny-cast m1"><${Knit} name="snowman" color="#FFF8EA" /></span>
        <span class="ny-cast m6"><${Knit} name="husky" color="#F7ECD6" /><small>Kimo</small></span>
        <span class="ny-cast m2"><${Knit} name="dancerQueena" color="#F472B6" /><small>Queena</small></span>
        <span class="ny-cast m3"><${Knit} name="dancerGracie" color="#FBBF24" /><small>Gracie</small></span>
        <span class="ny-cast m4"><${Knit} name="dancerValia" color="#34D399" /><small>Valia</small></span>
        <span class="ny-cast m5"><${Knit} name="dancerJoe" color="#60A5FA" /><small>Joe</small></span>
      </span>
      <span class="ny-family ny-family-mid">
        <span class="ny-disco"><${Knit} name="discoBall" color="#A78BFA" /></span>
        <span class="ny-cast m8"><${Knit} name="dancerWaseem" color="#FB923C" /><small>Waseem</small></span>
        <span class="ny-cast m9"><${Knit} name="dancerCarol" color="#C084FC" /><small>Carol</small></span>
        <span class="ny-cast m10"><${Knit} name="dancerAndrew" color="#2DD4BF" /><small>Andrew</small></span>
        <span class="ny-cast m11"><${Knit} name="dancerFady" color="#F87171" /><small>Fady</small></span>
        <span class="ny-disco"><${Knit} name="discoBall" color="#FDE047" /></span>
      </span>
      <span class="ny-family">
        <span class="ny-cast m12"><${Knit} name="dancerSamer" color="#38BDF8" /><small>Samer</small></span>
        <span class="ny-cast m13"><${Knit} name="dancerAndrea" color="#E879F9" /><small>Andrea</small></span>
        <span class="ny-cast m14"><${Knit} name="dancerSierrah" color="#4ADE80" /><small>Sierrah</small></span>
        <span class="ny-cast m15"><${Knit} name="dancerSalome" color="#FB7185" /><small>Salome</small></span>
        <span class="ny-cast m16"><${Knit} name="dancerSabine" color="#FDE047" /><small>Sabine</small></span>
        <span class="ny-cast m17"><${Knit} name="dancerSteffi" color="#F9A8D4" /><small>Steffi Lisa</small></span>
      </span>
    </div>`}
  </div>`;
}

export function apiBase() {
  const configured = window.SAMIAS_PARTY_CONFIG?.serverUrl;
  return typeof configured === 'string' ? configured.trim().replace(/\/+$/, '') : '';
}

export function apiUrl(path) {
  return `${apiBase()}${path}`;
}

const TRANSIENT_HTTP = new Set([502, 503, 504]);

/**
 * Fetch a room-server endpoint with bounded timeout and retry for cold starts
 * (e.g. Render Free waking up after idle) so buttons never get stuck forever.
 */
export async function fetchApi(path, {
  method = 'GET',
  timeoutMs = 35_000,
  totalMs = 70_000,
  retryDelayMs = 2_000,
  slowMs = 3_500,
  signal,
  onSlow,
} = {}) {
  const abortedError = () => Object.assign(new Error('Cancelled'), { name: 'AbortError' });
  const deadline = Date.now() + totalMs;
  const slowTimer = onSlow && slowMs > 0 ? setTimeout(() => { if (!signal?.aborted) onSlow(); }, slowMs) : null;
  const wait = (ms) => new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(abortedError());
    const id = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(id);
      reject(abortedError());
    };
    signal?.addEventListener('abort', onAbort, { once: true });
  });
  try {
    let lastErr;
    for (let attempt = 0; attempt < 3; attempt++) {
      if (signal?.aborted) throw abortedError();
      const remaining = deadline - Date.now();
      if (remaining <= 0) break;
      const attemptCtrl = new AbortController();
      const onOuterAbort = () => attemptCtrl.abort();
      signal?.addEventListener('abort', onOuterAbort, { once: true });
      let timedOut = false;
      const timer = setTimeout(() => {
        timedOut = true;
        attemptCtrl.abort();
      }, Math.min(timeoutMs, remaining));
      try {
        const res = await fetch(apiUrl(path), {
          method,
          cache: 'no-store',
          signal: attemptCtrl.signal,
        });
        clearTimeout(timer);
        signal?.removeEventListener('abort', onOuterAbort);
        if (!TRANSIENT_HTTP.has(res.status) || attempt === 2 || deadline - Date.now() <= retryDelayMs) return res;
        lastErr = new Error('The party server is waking up. Please try again in a moment.');
      } catch {
        clearTimeout(timer);
        signal?.removeEventListener('abort', onOuterAbort);
        if (signal?.aborted) throw abortedError();
        lastErr = timedOut
          ? new Error('The party server took too long to respond. Please try again.')
          : new Error('Could not reach the party server. Please try again.');
        if (attempt === 2 || deadline - Date.now() <= retryDelayMs) throw lastErr;
      }
      await wait(retryDelayMs);
    }
    throw lastErr || new Error('The party server took too long to respond. Please try again.');
  } finally {
    if (slowTimer) clearTimeout(slowTimer);
  }
}

export function wsBase() {
  const base = apiBase();
  if (base) return base.replace(/^http/i, 'ws');
  return `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}`;
}

export function normalizeRoom(raw) {
  return String(raw ?? '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
}

export function roomFromLocation() {
  const m = location.pathname.match(/^\/(?:host|tv|join|play)\/([A-Za-z]{4})\/?$/);
  if (m) return normalizeRoom(m[1]);
  const q = new URLSearchParams(location.search).get('room');
  return q ? normalizeRoom(q) : '';
}

// A TV can resume its own room after its tab closes. The private key stays in
// this browser's storage and is sent only in the authenticated socket message.
const LAST_HOST_KEY = 'samia-last-host';
const HOST_RESUME_MS = 24 * 60 * 60_000;
export function savedHost(code) {
  try {
    const saved = JSON.parse(localStorage.getItem(LAST_HOST_KEY));
    if (!saved || !/^[A-Z]{4}$/.test(saved.code) || typeof saved.key !== 'string' || !saved.key || !Number.isFinite(saved.at) || saved.at > Date.now() + 60_000 || Date.now() - saved.at >= HOST_RESUME_MS) return null;
    return !code || saved.code === code ? saved : null;
  } catch { return null; }
}
export function rememberHost(code, key, backup) {
  try { localStorage.setItem(LAST_HOST_KEY, JSON.stringify({ code, key, at: Date.now(), backup })); } catch { /* private window */ }
}
export function forgetHost(code) {
  try { if (savedHost(code)) localStorage.removeItem(LAST_HOST_KEY); } catch { /* private window */ }
}

export const RULES = {
  ...PICTURE_GAMES,
  clues: {
    title: 'Bible Clue Race', icon: 'clues', blurb: 'Guess a person or place from three Bible clues.',
    steps: ['Six mysteries. A new hint appears every 8 seconds.', 'Tap one answer per mystery. A wrong guess earns zero, so wait for another hint if you need it.', 'First correct gets 300 points, then 200, 150 and 100. Add 50 on hint one or 25 on hint two.'],
  },
  whispers: {
    title: 'Christmas Whispers', icon: 'whisper', blurb: 'Pass secret sentences and drawings. Watch the stories change.',
    steps: ['Write a short sentence or pick one of three ideas. Keep it secret!', 'Draw what you read or guess what you see. No writing on drawings.', 'Finish a drawing or guess for 50 points. Vote for the funniest story to give its starter 50 more.'],
  },
  rescue: {
    title: 'Save Santa!', icon: 'santa', blurb: 'Call out repairs. Only a teammate has the right controls.',
    steps: ['Read the name and repair on your phone out loud. Someone else has the controls!', 'When you hear your name, tap the matching control or set the slider. Beat the timer!', 'Meet the repair goals and keep the sleigh flying through three missions.'],
  },
  present: {
    title: 'One More Present', icon: 'gift', blurb: 'Keep your points or risk them on a shared present.',
    steps: ['Start each of three rounds with 100 points. Four gifts add points or double them. One hides coal.', 'Pick Keep or Risk in secret. If time runs out after 10 seconds, you keep your points.', 'Everyone who risks opens the same gift. Coal takes only unbanked points. Once safe, send reactions to the TV!'],
  },
  joes: {
    title: 'Who Knows the Joes?', icon: 'heart', blurb: 'How well can you guess each other’s answers?',
    steps: ['Each person gets two turns in the spotlight. Pick your answer in secret.', 'Everyone else has 20 seconds to guess. Each match earns 100 points.', 'If everyone guesses right, the person in the spotlight gets 50 bonus points.'],
  },
  race: {
    title: "Kimo's Race", icon: 'husky', blurb: 'Tap your paws. Freeze when Santa looks.',
    steps: ['Tap left, right, left, right with both thumbs.', 'When Santa looks up, freeze. Tap and you slide back.', 'First across the line takes 500 points.'],
  },
  snow: {
    title: 'Snowball Fight', icon: 'snowman', blurb: 'Last one standing. The TV is the arena.',
    steps: ['Your phone is the controller. Drag on the left to move, and hold the right side to throw. Do both at once.', 'You throw the way you are facing. Three hits and you are out.', 'Stay inside the dotted line. The storm keeps closing in.'],
  },
  slice: {
    title: 'Present Slice', icon: 'sliced', blurb: 'Swipe to slice presents. Never the coal.',
    steps: ['Presents fly up your phone. Swipe through them before they fall.', 'A present is 1 point and a gold star is 3. Slice three or more in one swipe for extra.', 'Coal costs you 5 points and freezes your blade for a second.'],
  },
  flick: {
    title: 'Snowball Flick', icon: 'flicked', blurb: 'Flick snowballs from your phone to the TV.',
    steps: ['Find yourself at the bottom of the TV, then flick your snowball toward a target.', 'A harder flick goes farther. The far hills pay more, and the golden husky pays 5.', 'First ball to land gets it. Hitting Santa costs you 3.'],
  },
  duel: {
    title: 'Quick Draw', icon: 'bolt', blurb: 'One on one. Tap when Santa appears.',
    steps: ['A knockout tournament, two players at a time.', 'Tap your phone the moment Santa appears. Tap at anything else and you lose the point.', 'Not dueling? Bet on the winner for 25 points.'],
  },
  tug: {
    title: 'Tug of War', icon: 'rope', blurb: 'Two teams, one rope. Keep the beat.',
    steps: ['Two teams, picked at random.', 'Tap once each time the ring closes, in time with the drum. It gets faster.', 'Mashing slows your team down. When everyone hits the beat together, you pull harder.'],
  },
  impostor: {
    title: 'Elf Impostor', icon: 'gingerbread', blurb: 'One of you has no idea what the word is.',
    steps: ['Everyone gets the same secret word, except one impostor.', 'Take turns saying one clue out loud. Not too obvious, or the impostor will work it out.', 'Vote for the impostor. If you catch them, they get one guess at the word.'],
  },
  wordle: {
    title: 'Wordle Race', icon: 'tiles', blurb: 'Same word, own board. First to solve it wins.',
    steps: ['Everyone gets the same five-letter word. It has something to do with Christmas.', 'Green is the right spot. Gold is the wrong spot. Dark is not in the word.', 'First to solve it takes 500 points. No clock, so everyone else can keep going for fewer.'],
  },
  trivia: {
    title: 'Bible Trivia', icon: 'bible', blurb: 'Choose Christmas, Family, Funny Bible Facts or Kids.',
    steps: ['Answer ten questions on your phone at your own pace.', 'Everyone gets the same questions in a different order. Each correct answer earns 100 points.', 'You’ll see the answer and Bible reference after every pick.'],
  },
  sketch: {
    title: 'Sketch-Off', icon: 'pencil', blurb: 'Same prompt, everyone draws. Vote for the best.',
    steps: ['Everyone gets the same prompt and 90 seconds to draw it on their phone.', 'The drawings go up with no names. Vote for the best one that is not yours.', 'Most votes takes 400 points. Backing the winner is worth 50.'],
  },
  charades: {
    title: 'Reverse Charades', icon: 'actor', blurb: 'Everyone acts. One person guesses.',
    steps: ['One person guesses. Everyone else reads the word on their phone and acts it out together.', 'No talking and no sounds. Actors, tap Got it when they say the word.', 'You have 60 seconds per turn. With six or more players, each team gets three turns.'],
  },
};

/** A socket that keeps coming back, because phones lock and Wi-Fi drops. */
export function connect(path, { onOpen, onMessage, onDenied, onNotFound, onStatus = () => {} }) {
  const SYNC_MS = 3 * 60_000;
  const SYNC_WAIT_MS = 30_000;
  let ws;
  let retry = 0;
  let stopped = false;
  let timer;
  let syncTimer;
  let syncDeadline;
  let joined = false;
  let lastSync = -Infinity;
  let held = null; // a Join tapped before the connection was ready
  const clearSync = () => {
    clearTimeout(syncTimer);
    clearTimeout(syncDeadline);
    syncDeadline = null;
  };
  const sync = () => {
    if (stopped || !joined || ws.readyState !== 1 || syncDeadline !== null) return;
    const socket = ws;
    lastSync = Date.now();
    socket.send(JSON.stringify({ t: 'sync' }));
    // A socket can appear open after Wi-Fi has disappeared. Reconnect if the
    // server cannot answer, so a returning phone gets a fresh view and clock.
    syncDeadline = setTimeout(() => {
      syncDeadline = null;
      if (socket === ws && !stopped) socket.close();
    }, SYNC_WAIT_MS);
    clearTimeout(syncTimer);
    syncTimer = setTimeout(sync, SYNC_MS);
  };
  const open = () => {
    clearTimeout(timer);
    clearSync();
    joined = false;
    lastSync = -Infinity;
    let previous;
    const socket = ws = new WebSocket(`${wsBase()}${path}${path.includes('?') ? '&' : '?'}updates=1`);
    socket.onopen = () => {
      if (socket !== ws || stopped) return;
      retry = 0;
      onStatus(true);
      onOpen?.();
      if (held) socket.send(JSON.stringify(held));
      held = null;
    };
    socket.onmessage = (e) => {
      if (socket !== ws || stopped) return;
      let msg = JSON.parse(e.data);
      if (msg.t === 'update') {
        try {
          msg = { t: 'view', view: applyViewUpdate(previous, msg), backup: msg.backup };
        } catch { socket.close(); return; }
      }
      if (msg.t === 'view') previous = msg.view;
      if (msg.t === 'bye' || msg.t === 'replaced' || msg.t === 'denied') previous = null;
      if (msg.t === 'sync') {
        if (joined && Number.isFinite(msg.now)) {
          clearTimeout(syncDeadline);
          syncDeadline = null;
          syncClock(msg.now);
        }
        return;
      }
      // Only a signed-in TV or player receives a view. An unused join page
      // therefore does not keep an empty party awake.
      if (msg.t === 'view' && !joined) { joined = true; sync(); }
      if (msg.t === 'bye' || msg.t === 'replaced' || msg.t === 'denied') { joined = false; clearSync(); }
      onMessage(msg);
    };
    socket.onclose = (e) => {
      if (socket !== ws) return;
      joined = false;
      clearSync();
      if (e.code === 4003) { stop(); return onDenied?.(); }
      if (e.code === 4004) { stop(); return onNotFound?.(); }
      onStatus(false);
      if (!stopped) timer = setTimeout(open, Math.min(4000, 300 * 2 ** retry++));
    };
  };
  const onVisible = () => {
    if (!document.hidden && !stopped && ws.readyState > 1) { retry = 0; open(); }
    else if (!document.hidden && Date.now() - lastSync >= SYNC_MS) sync();
  };
  const stop = () => {
    stopped = true;
    joined = false;
    held = null;
    clearTimeout(timer);
    clearSync();
    document.removeEventListener('visibilitychange', onVisible);
    ws.close();
  };
  open();
  document.addEventListener('visibilitychange', onVisible);
  return {
    send: (msg) => {
      if (stopped) return;
      if (ws.readyState === 1) ws.send(JSON.stringify(msg));
      else if (msg.t === 'join') held = msg; // anything else could land in the wrong round if it arrived late
    },
    stop,
  };
}

let offset = 0;
let synced = false;
/** Keep the best estimate. A message that took longer to arrive makes the server look further behind. */
export const syncClock = (time) => {
  const sample = time - Date.now();
  if (!synced || sample > offset || offset - sample > 1500) offset = sample;
  synced = true;
};
export const serverNow = () => Date.now() + offset;
export const secondsLeft = (endsAt) => Math.max(0, Math.ceil((endsAt - offset - Date.now()) / 1000));


export function useSeconds(endsAt) {
  const [, tick] = useState(0);
  useEffect(() => {
    if (!endsAt) return;
    const id = setInterval(() => tick((n) => n + 1), 200);
    return () => clearInterval(id);
  }, [endsAt]);
  return endsAt ? secondsLeft(endsAt) : null;
}

// All TVs in a large room cycle through the same page. Rejoining an
// existing scene picks up the current page without a new server broadcast.
export function useTVPage(view, items, size = 12, intervalMs = 6000) {
  const count = items?.length ?? 0;
  if (count <= 24 && (view.players?.length ?? count) <= 24) size = Math.max(size, count);
  const pages = Math.max(1, Math.ceil(count / size));
  const epoch = view.scene?.displayFrom ?? 0;
  const [, refresh] = useState(0);
  useEffect(() => {
    if (pages <= 1) return;
    let timer;
    function schedule() {
      const elapsed = Math.max(0, serverNow() - epoch);
      timer = setTimeout(() => {
        refresh(n => n + 1);
        schedule();
      }, intervalMs - elapsed % intervalMs + 10);
    }
    schedule();
    return () => clearTimeout(timer);
  }, [pages, epoch, intervalMs]);
  const page = Math.floor(Math.max(0, serverNow() - epoch) / intervalMs) % pages;
  const start = page * size;
  return { page, pages, start, items: (items ?? []).slice(start, start + size) };
}

export const Timer = ({ endsAt }) => {
  const left = useSeconds(endsAt);
  return left === null ? null : html`<span class=${`timer ${left <= 5 ? 'low' : ''}`}>${left > 99 ? clock(left) : left}</span>`;
};
export const Knit = ({ name, color, cls = '' }) => html`<img class=${`knit ${cls}`} src=${knit(name, color)} alt="" draggable="false" />`;
export const Person = ({ p, cls = '', children }) => p && html`<span class=${`person ${cls}`}><${Knit} name=${p.motif} color=${p.color} /><span class="pname">${p.name}</span>${children}</span>`;
export const Steps = ({ game }) => html`<ol class="steps">${RULES[game].steps.map((s) => html`<li>${s}</li>`)}</ol>`;
export function ModePicker({ view, send }) {
  const { game, mode } = view.scene;
  if (!MODES[game]) return null;
  if (!view.controls.length) return html`<p class="mode-waiting">${findMode(game, mode)?.title} · Waiting for the host</p>`;
  return html`<div class="mode-picker" role="group" aria-label="Game mode">
    ${MODES[game].map(({ id, title, description }) => html`<button key=${id} type="button" aria-label=${title} aria-pressed=${mode === id}
      onClick=${() => send({ t: 'control', do: 'mode', mode: id, sceneId: view.sceneId })}>
      <strong>${title}</strong><span>${description}</span>
    </button>`)}
  </div>`;
}

export const byId = (view) => { const m = new Map(view.players.map((p) => [p.id, p])); return (id) => m.get(id) ?? { id, name: 'Someone who left', color: '#4B5563', motif: 'star' }; };
export const list = (names) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`);

export function resultLines(s, who) {
  const impostor = who(s.impostorId).name;
  if (s.stole) return [`${impostor} was caught, then stole it`, `They guessed the word and take 200 points.`];
  if (s.caught) return [`You caught ${impostor}`, s.guess ? `Their guess was "${s.guess}". Wrong.` : 'They ran out of time to guess.'];
  return [`${impostor} fooled you all`, s.tied ? 'The vote was tied, so the impostor walks away with 400 points.' : 'Nobody pinned it on them. That is 400 points.'];
}

/** A row of letter tiles. Leave out the word to show colors only. */
export const Tiles = ({ word = '', marks = '', cls = '' }) => html`<span class=${`tiles ${cls}`}>${[0, 1, 2, 3, 4].map((i) => html`<i key=${`${i}${marks[i] ?? ''}`} class=${marks[i] ?? (word[i] ? 'typed' : '')} style=${`--d:${i * 110}ms`}>${word[i] ?? ''}</i>`)}</span>`;
export const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
export const ordinal = (n) => `${n}${n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`;

export const Art = ({ art, room, cls = '', lazy = false }) => html`<img loading=${lazy ? 'lazy' : 'eager'} class=${`art ${cls}`} src=${apiUrl(room ? `/art/${room}/${art}.svg` : `/art/${art}.svg`)} alt="" draggable="false" />`;


let version;
/** Reload the page when the game has been updated while it was open. */
export function keepFresh(next) {
  if (version && next !== version) location.reload();
  version ??= next;
}
