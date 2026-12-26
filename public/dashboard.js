import { html, render, useState, useEffect, useRef } from '/vendor/preact.js';
import { knit } from '/knit.js';
import { RULES } from '/shared.js';

const number = new Intl.NumberFormat();
const time = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' });
const dateTime = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
const validTime = value => typeof value === 'number' && Number.isFinite(value) && value > 0;
const dateLabel = value => validTime(value) ? dateTime.format(value) : 'Unavailable';
const endLabel = (start, end) => validTime(start) && new Date(start).toDateString() === new Date(end).toDateString() ? time.format(end) : dateLabel(end);
const live = room => room.players.some(player => player.online);
const gameTitle = game => RULES[game]?.title || 'Game';
const figureClass = value => value.length > 9 ? 'duration-wide' : value.length > 6 ? 'duration-long' : value.length > 4 ? 'duration-medium' : '';

export function duration(value) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) return '—';
  const minutes = Math.floor(value / 60_000);
  if (!minutes) return value > 0 ? `${Math.max(1, Math.floor(value / 1000))}s` : '0m';
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h${minutes % 60 ? ` ${minutes % 60}m` : ''}`;
}

const durationDetail = value => typeof value === 'number' && Number.isFinite(value)
  ? `${Math.floor(Math.max(0, value) / 1000).toLocaleString()} seconds of measured play`
  : 'Play time was not recorded for this older room.';

function Icon({ name, className = '' }) {
  const paths = {
    refresh: html`<path d="M20 6v5h-5M4 18v-5h5" /><path d="M6.1 8a7 7 0 0 1 11.6-2L20 9M4 15l2.3 3A7 7 0 0 0 17.9 16" />`,
    logout: html`<path d="M10 4H5v16h5M9 12h12m-5-5 5 5-5 5" />`,
    eye: html`<path d="M2 12s3.7-7 10-7 10 7 10 7-3.7 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" />`,
    hidden: html`<path d="m3 3 18 18M10.5 5.2 12 5c6.3 0 10 7 10 7a20 20 0 0 1-3.1 3.8M6.1 6.1A22 22 0 0 0 2 12s3.7 7 10 7a12 12 0 0 0 5.3-1.3M10 10a3 3 0 0 0 4 4" />`,
    search: html`<circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" />`,
    chevron: html`<path d="m5 9 7 7 7-7" />`,
  };
  return html`<svg class=${`icon ${className}`} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}

function Masthead({ signedIn, onLogout, busy }) {
  return html`<header class="masthead">
    <div class="masthead-inner">
      <a class="brand" href="/" aria-label="Samia’s Party home"><img src=${knit('gift', '#E8B23A', 7)} width="48" height="48" alt="" /><span>Samia’s Party</span></a>
      ${signedIn && html`<button class="signout private-content" onClick=${onLogout} disabled=${busy}><${Icon} name="logout" /><span>Sign out</span></button>`}
    </div>
    <div class="stitch-trim" aria-hidden="true"></div>
  </header>`;
}

function Login({ busy, message, onSubmit, retryLogout, onRetryLogout }) {
  const [visible, setVisible] = useState(false);
  return html`<main class="login-main">
    <section class="login-panel" aria-labelledby="login-title">
      <h1 id="login-title">Party dashboard</h1>
      <p class="login-description">Sign in to see family activity and scores.</p>
      <form onSubmit=${onSubmit}>
        <label for="dashboard-password">Password</label>
        <div class="password-field">
          <input id="dashboard-password" name="password" type=${visible ? 'text' : 'password'} autocomplete="current-password" required maxlength="256" disabled=${busy} aria-describedby=${message ? 'login-message' : undefined} />
          <button type="button" class="visibility-button" onClick=${() => setVisible(value => !value)} aria-label=${visible ? 'Hide password' : 'Show password'} aria-pressed=${visible} disabled=${busy}><${Icon} name=${visible ? 'hidden' : 'eye'} /></button>
        </div>
        ${message && html`<p id="login-message" class="form-message" role="alert">${message}</p>`}
        <button class="login-button" type="submit" disabled=${busy}>${busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
      ${retryLogout && html`<button class="retry-link" onClick=${onRetryLogout} disabled=${busy}>Retry sign out</button>`}
    </section>
  </main>`;
}

function statusText(room) {
  if (room.status === 'playing') return gameTitle(room.game);
  if (room.status === 'paused') return room.game ? `${gameTitle(room.game)} · Paused` : 'Paused';
  if (room.status === 'results') return 'Results';
  if (room.status === 'between') return 'Between rounds';
  if (room.status === 'idle') return 'Inactive';
  if (room.status === 'lobby') return 'In the lobby';
  return 'Saved';
}

function scoreConcern(status) {
  if (status === 'conflict') return 'This room needs to reopen its TV to continue saving scores.';
  if (status === 'retrying') return 'Score saving is retrying. Keep the TV open until scores are saved.';
  if (status === 'memory') return 'These scores are held in memory while score storage is unavailable.';
  return null;
}

function GameHistory({ games = [] }) {
  return html`<details class="game-history">
    <summary>Game history <span class="history-count">${number.format(games.length)}</span></summary>
    ${games.length ? html`<ol>${games.slice(0, 40).map((game, index) => html`<li key=${`${game.startedAt}-${index}`}>
      <div><strong>${gameTitle(game.game)}</strong><span>${dateLabel(game.startedAt)}${validTime(game.endedAt) ? html`<span aria-hidden="true"> – </span>${endLabel(game.startedAt, game.endedAt)}` : ' · In progress'}</span></div>
      <span class="history-time" title=${durationDetail(game.playMs)}>${duration(game.playMs)}</span>
    </li>`)}</ol>` : html`<p>No games recorded yet.</p>`}
  </details>`;
}

function FamilyRoom({ room, index, open, onToggle, generatedAt }) {
  const concern = scoreConcern(room.scoreStatus);
  const symbols = ['snowflake', 'tree', 'heart', 'gift', 'bell', 'star'];
  const last = live(room) && room.status !== 'idle' ? 'Now' : validTime(room.lastSeenAt)
    ? new Date(room.lastSeenAt).toDateString() === new Date(generatedAt).toDateString() ? time.format(room.lastSeenAt) : dateLabel(room.lastSeenAt)
    : 'Unavailable';
  return html`<details class="family-room" open=${open}>
    <summary class="room-line" onClick=${event => { event.preventDefault(); onToggle(room.id); }}>
      <span class="room-identity"><img src=${knit(symbols[index % symbols.length], index % 2 ? '#1E4B3B' : '#BD233D', 6)} width="37" height="37" alt="" /><strong>${room.id}</strong></span>
      <span class="room-names">${room.players.map(player => player.name).join(', ') || 'No players'}</span>
      <span class=${`room-status status-${room.status}`}><span class="status-dot" aria-hidden="true"></span><span>${statusText(room)}</span></span>
      <span class="room-time" title=${durationDetail(room.playMs)}><span class="mobile-label">Play time </span>${duration(room.playMs)}</span>
      <span class="last-active" title=${dateLabel(room.lastSeenAt)}><span class="mobile-label">Last active </span>${last}</span>
      <${Icon} name="chevron" className="row-chevron" />
    </summary>
    <div class="room-expanded">
      <div class="players-panel"><table>
        <caption class="sr-only">Players in room ${room.id}</caption>
        <thead><tr><th scope="col">Player</th><th scope="col">Score</th><th scope="col">Play time</th></tr></thead>
        <tbody>${[...room.players].sort((a, b) => b.score - a.score).map((player, index) => html`<tr key=${`${player.name}-${index}`}>
          <th scope="row"><span class="player-name">${player.name}<span class=${`player-presence ${player.online ? 'online' : ''}`} title=${player.online ? 'Online' : 'Offline'}><span class="sr-only">${player.online ? 'Online' : 'Offline'}</span></span></span></th>
          <td>${number.format(player.score)}</td><td title=${durationDetail(player.playMs)}>${duration(player.playMs)}</td>
        </tr>`)}</tbody>
      </table></div>
      ${concern && html`<p class="room-warning" role="status">${concern}</p>`}
      ${room.playMs === null && html`<p class="legacy-note">Scores were saved before time tracking began. Earlier play times are unavailable.</p>`}
      <${GameHistory} games=${room.games} />
    </div>
  </details>`;
}

function Report({ report, refreshing, error, onRefresh }) {
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(() => new Set(report.rooms[0] ? [report.rooms[0].id] : []));
  const search = query.trim().toLocaleLowerCase();
  const rooms = report.rooms.filter(room => (tab === 'all' || (tab === 'live' ? live(room) : !live(room)))
    && (!search || room.players.some(player => player.name.toLocaleLowerCase().includes(search))));
  const toggle = id => setExpanded(current => { const next = new Set(current); if (next.has(id)) next.delete(id); else next.add(id); return next; });
  const { summary } = report;
  const hasMeasuredRoom = report.rooms.some(room => room.playMs != null);
  const stats = [['Families playing', number.format(summary.familiesPlaying)], ['Players online', number.format(summary.playersOnline)], ['Games started', number.format(summary.gamesStarted)], ['Total play time', duration(report.rooms.length && !hasMeasuredRoom ? null : summary.playMs)]];
  const saving = report.historyStatus === 'memory' ? 'Activity history is currently held in memory. It may be lost if the server restarts.'
    : report.historyStatus === 'retrying' ? 'Activity history is waiting to save. Keep the party open while storage reconnects.'
    : report.historyStatus === 'partial' ? 'Some older history could not be loaded. The visible totals may be incomplete.' : null;
  return html`<main class="dashboard-main private-content">
    <section class="dashboard-heading" aria-labelledby="dashboard-title">
      <h1 id="dashboard-title">Party dashboard</h1>
      <div class="refresh-controls"><p class=${`updated ${error ? 'update-warning' : ''}`}><span class="status-dot" aria-hidden="true"></span>${error ? 'Refresh needed' : `Updated ${validTime(report.generatedAt) ? time.format(report.generatedAt) : 'just now'}`}</p>
        <button class="refresh-button" onClick=${onRefresh} disabled=${refreshing} aria-label="Refresh dashboard"><${Icon} name="refresh" className=${refreshing ? 'refreshing' : ''} /><span>${refreshing ? 'Refreshing…' : 'Refresh'}</span></button>
      </div>
    </section>
    ${error && html`<p class="dashboard-alert" role="alert">${error} Showing the last loaded data.</p>`}
    ${saving && html`<p class="dashboard-alert" role="status">${saving}</p>`}
    <section class="statistics" aria-label="Party statistics">${stats.map(([label, value]) => html`<div class="stat" key=${label}><h2>${label}</h2><p class=${figureClass(value)}>${value}</p></div>`)}</section>
    <section class="rooms-panel" aria-labelledby="rooms-title">
      <div class="rooms-toolbar"><h2 id="rooms-title">Family rooms</h2>
        <div class="room-tabs" role="group" aria-label="Filter family rooms">${[['all', 'All rooms'], ['live', 'Live'], ['saved', 'Saved']].map(([value, label]) => html`<button key=${value} class=${tab === value ? 'selected' : ''} aria-pressed=${tab === value} onClick=${() => setTab(value)}>${label}</button>`)}</div>
        <label class="player-search"><${Icon} name="search" /><span class="sr-only">Find a player</span><input type="search" value=${query} onInput=${event => setQuery(event.target.value)} placeholder="Find a player" maxlength="80" autocomplete="off" /></label>
      </div>
      <div class="room-columns" aria-hidden="true"><span>Room</span><span>Players</span><span>Status</span><span>Play time</span><span>Last active</span><span></span></div>
      <div class="room-list">${rooms.map((room, index) => html`<${FamilyRoom} key=${room.id} room=${room} index=${index} open=${expanded.has(room.id)} onToggle=${toggle} generatedAt=${report.generatedAt} />`)}</div>
      ${!rooms.length && html`<div class="empty-state"><h3>${search ? 'No matching players' : tab === 'live' ? 'No players online' : tab === 'saved' ? 'No saved rooms yet' : 'Your next party starts here'}</h3><p>${search ? 'Try another name or clear the search.' : tab === 'live' ? 'Rooms appear here when players connect their phones.' : tab === 'saved' ? 'Family rooms appear here after their players go offline.' : 'Family rooms appear after the first player joins.'}</p>${(search || tab !== 'all') && html`<button class="retry-link" onClick=${() => { setQuery(''); setTab('all'); }}>Show all rooms</button>`}</div>`}
      <footer class="rooms-footer"><p>Each room counts as one family. Play time excludes lobbies, pauses and breaks between rounds.</p><p class="retention-note">${number.format(rooms.length)} ${rooms.length === 1 ? 'room' : 'rooms'} shown · Rooms are kept for up to ${report.retentionDays || 30} days after activity. Times are local to this device. Play time stops after 5 minutes without input.</p></footer>
    </section>
  </main>`;
}

function Dashboard() {
  const [report, setReport] = useState(null);
  const [phase, setPhase] = useState('checking');
  const [refreshing, setRefreshing] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [retryLogout, setRetryLogout] = useState(false);
  const request = useRef({ generation: 0, controller: null, active: false, signedOut: false, authenticated: false, checked: false, resumeOnVisible: false });
  const signedIn = phase === 'ready' && report !== null;

  function cancel() {
    request.current.generation++;
    request.current.controller?.abort();
    request.current.controller = null;
    request.current.active = false;
  }
  function clearPrivate() {
    document.documentElement.classList.add('dashboard-hidden');
    request.current.authenticated = false;
    setReport(null);
    setError('');
    setRefreshing(false);
  }
  async function send(path, body, signal) {
    const response = await fetch(`/api/dashboard/${path}`, {
      method: body === undefined ? 'GET' : 'POST', credentials: 'same-origin', cache: 'no-store', redirect: 'error', signal,
      ...(body === undefined ? {} : { headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }),
    });
    return response;
  }
  async function load({ initial = false, force = false } = {}) {
    if (request.current.signedOut || (request.current.active && !force) || document.hidden) return;
    if (force) cancel();
    const generation = ++request.current.generation;
    const controller = new AbortController();
    request.current.controller = controller;
    request.current.active = true;
    setRefreshing(true);
    if (initial) setPhase('checking');
    const timeout = setTimeout(() => controller.abort(), initial ? 90_000 : 25_000);
    try {
      const response = await send('stats', undefined, controller.signal);
      if (request.current.generation !== generation) return;
      if (response.status === 401) {
        request.current.checked = true;
        clearPrivate(); setPhase('login'); setMessage(initial ? '' : 'Your session expired. Sign in again.'); return;
      }
      if (!response.ok) {
        if (response.status === 503) throw Error('The dashboard is unavailable. Try again shortly.');
        if (response.status === 429) throw Error('Please wait a moment before refreshing again.');
        throw Error('The dashboard could not refresh. Try again shortly.');
      }
      const value = await response.json();
      if (request.current.generation !== generation) return;
      if (!value || !Array.isArray(value.rooms) || !value.summary) throw Error('The dashboard response could not be read. Try refreshing.');
      request.current.authenticated = true; request.current.checked = true;
      setReport(value); setError(''); setMessage(''); setPhase('ready');
      document.documentElement.classList.remove('dashboard-hidden');
    } catch (failure) {
      if (request.current.generation !== generation) return;
      const text = failure.name === 'AbortError' ? 'The dashboard took too long to respond. Try again.' : failure.message || 'The dashboard could not connect. Try again.';
      if (initial) { request.current.checked = true; clearPrivate(); setPhase('login'); setMessage(text); }
      else setError(text);
    } finally {
      clearTimeout(timeout);
      if (request.current.generation === generation) { request.current.active = false; setRefreshing(false); }
    }
  }
  async function signIn(event) {
    event.preventDefault();
    if (phase === 'signing-in') return;
    const input = event.currentTarget.elements.namedItem('password');
    const password = input.value;
    input.value = '';
    cancel(); clearPrivate(); request.current.checked = true; setPhase('signing-in'); setMessage(''); setRetryLogout(false);
    const generation = request.current.generation;
    const controller = new AbortController(); request.current.controller = controller;
    const timeout = setTimeout(() => controller.abort(), 20_000);
    try {
      const response = await send('login', { password }, controller.signal);
      if (request.current.generation !== generation) return;
      if (!response.ok) {
        if (response.status === 401) throw Error('That password didn’t match. Please try again.');
        if (response.status === 429) { const seconds = Number(response.headers.get('retry-after')); throw Error(Number.isFinite(seconds) && seconds > 0 ? `Please wait ${Math.ceil(seconds)} seconds before signing in again.` : 'Too many sign-in attempts. Please wait a moment.'); }
        if (response.status === 503) throw Error('The dashboard is unavailable. Try again shortly.');
        throw Error('Sign-in could not finish. Please try again.');
      }
      request.current.signedOut = false;
      request.current.resumeOnVisible = document.hidden;
      if (document.hidden) setPhase('checking');
      await load({ initial: true, force: true });
    } catch (failure) {
      if (request.current.generation !== generation) return;
      setPhase('login'); setMessage(failure.name === 'AbortError' ? 'Sign-in took too long. Please try again.' : failure.message || 'Could not connect. Please try again.');
    } finally { clearTimeout(timeout); }
  }
  async function signOut() {
    cancel(); request.current.signedOut = true; clearPrivate(); setPhase('signing-out'); setMessage(''); setRetryLogout(false);
    const generation = request.current.generation;
    const controller = new AbortController(); request.current.controller = controller;
    const timeout = setTimeout(() => controller.abort(), 15_000);
    try {
      const response = await send('logout', {}, controller.signal);
      if (request.current.generation !== generation) return;
      if (!response.ok && response.status !== 401) throw Error();
      setPhase('login'); setMessage('You’re signed out.');
    } catch {
      if (request.current.generation === generation) { setPhase('login'); setRetryLogout(true); setMessage('Could not confirm sign out. Reconnect and retry sign out.'); }
    } finally { clearTimeout(timeout); }
  }
  useEffect(() => {
    load({ initial: true });
    const interval = setInterval(() => { if (!document.hidden && request.current.authenticated) load(); }, 15_000);
    const hide = () => { cancel(); clearPrivate(); setPhase(request.current.signedOut ? 'login' : 'checking'); };
    const show = event => { if (event.persisted && !request.current.signedOut) { clearPrivate(); load({ initial: true, force: true }); } };
    const visible = () => {
      if (document.hidden) {
        if (request.current.authenticated || !request.current.checked) {
          request.current.resumeOnVisible = true;
          cancel(); clearPrivate(); setPhase('checking');
        }
        return;
      }
      if (!request.current.signedOut && (request.current.resumeOnVisible || !request.current.checked)) {
        request.current.resumeOnVisible = false;
        load({ initial: true, force: true });
      }
    };
    addEventListener('pagehide', hide); addEventListener('pageshow', show); document.addEventListener('visibilitychange', visible);
    return () => { clearInterval(interval); cancel(); removeEventListener('pagehide', hide); removeEventListener('pageshow', show); document.removeEventListener('visibilitychange', visible); };
  }, []);
  return html`<${Masthead} signedIn=${signedIn} onLogout=${signOut} busy=${false} />
    ${signedIn ? html`<${Report} report=${report} refreshing=${refreshing} error=${error} onRefresh=${() => load({ force: true })} />`
      : phase === 'signing-out' ? html`<main class="initial-loading" role="status">Signing out…</main>`
        : phase === 'checking' ? html`<main class="initial-loading" role="status"><p>Opening your dashboard…</p><p class="loading-note">The first visit can take about a minute while the server wakes up.</p></main>`
        : html`<${Login} busy=${phase === 'signing-in'} message=${message} onSubmit=${signIn} retryLogout=${retryLogout} onRetryLogout=${signOut} />`}`;
}

render(html`<${Dashboard} />`, document.getElementById('app'));
