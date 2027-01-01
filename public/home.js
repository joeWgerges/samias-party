import { MAX_TVS, MAX_PLAYERS } from '/room-limits.js';
import { html, render, useState, useEffect, useRef } from '/vendor/preact.js';
import { dressPage } from '/knit.js';
import { BRAND_TITLE, Slogan, PartyLights, RULES, Knit, apiUrl, fetchApi, normalizeRoom, savedHost, forgetHost } from '/shared.js';

dressPage();

const GAME_LIST = Object.entries(RULES);

function Home() {
  const [code, setCode] = useState('');
  const [joining, setJoining] = useState(false);
  const [hosting, setHosting] = useState(false);
  const [waking, setWaking] = useState(false);
  const [error, setError] = useState('');
  const [resume, setResume] = useState(null);
  const hostReq = useRef(null);
  const joinReq = useRef(null);

  useEffect(() => {
    let active = true;
    const warmServer = () => fetch(apiUrl('/health'), { cache: 'no-store' }).catch(() => {});
    const checkResume = (warmIfUnchecked) => {
      const previous = savedHost();
      // A verified TV can recover a room even if the free cache was restarted.
      if (previous?.backup) {
        setResume(previous);
        if (warmIfUnchecked) warmServer();
        return;
      }
      if (previous) {
        fetch(apiUrl(`/api/rooms/${previous.code}`), { cache: 'no-store' })
          .then(async (res) => {
            const data = await res.json().catch(() => ({}));
            if (!active) return;
            if (res.ok && data.exists) setResume(previous);
            else if (res.status === 404) { forgetHost(previous.code); setResume(null); }
          }).catch(() => {});
        return;
      }
      setResume(null);
      if (warmIfUnchecked) warmServer();
    };

    const resetPending = () => {
      const activeHost = hostReq.current;
      hostReq.current = null;
      activeHost?.abort();
      const activeJoin = joinReq.current;
      joinReq.current = null;
      activeJoin?.abort();
      setHosting(false);
      setJoining(false);
      setWaking(false);
    };

    const onPageShow = (e) => {
      // Returning via browser Back/Forward cache can preserve stale "Setting up your room…" state.
      resetPending();
      if (e.persisted) {
        setError('');
        checkResume(true);
      }
    };

    checkResume(true);
    window.addEventListener('pageshow', onPageShow);
    window.addEventListener('pagehide', resetPending);
    return () => {
      active = false;
      window.removeEventListener('pageshow', onPageShow);
      window.removeEventListener('pagehide', resetPending);
      resetPending();
    };
  }, []);

  function cancelHost() {
    const ctrl = hostReq.current;
    hostReq.current = null;
    ctrl?.abort();
    setHosting(false);
    setWaking(false);
  }

  function resumeParty() {
    const previous = savedHost(resume?.code);
    if (!previous) { setResume(null); return; }
    try { sessionStorage.setItem(`samia-host:${previous.code}`, previous.key); } catch { /* host can read the local fallback */ }
    location.href = `/host/${previous.code}`;
  }

  async function hostParty() {
    if (hosting) return;
    const ctrl = new AbortController();
    hostReq.current = ctrl;
    setError('');
    setHosting(true);
    setWaking(false);
    try {
      const res = await fetchApi('/api/rooms', {
        method: 'POST',
        signal: ctrl.signal,
        onSlow: () => { if (hostReq.current === ctrl) setWaking(true); },
      });
      const data = await res.json().catch(() => ({}));
      if (hostReq.current !== ctrl) return;
      if (!res.ok || !data.code) throw new Error(data.error || 'Could not start a party right now.');
      try { sessionStorage.setItem(`samia-host:${data.code}`, data.hostKey); } catch { /* private window */ }
      hostReq.current = null;
      location.href = `/host/${data.code}`;
    } catch (err) {
      if (hostReq.current !== ctrl || err?.name === 'AbortError') return;
      hostReq.current = null;
      setError(err.message || 'Could not connect to the game server.');
      setHosting(false);
      setWaking(false);
    }
  }

  async function joinParty(e) {
    e.preventDefault();
    if (joining) return;
    const clean = normalizeRoom(code);
    if (clean.length !== 4) return setError('Type the 4-letter room code shown on the TV.');
    const ctrl = new AbortController();
    joinReq.current = ctrl;
    setError('');
    setJoining(true);
    try {
      const res = await fetchApi(`/api/rooms/${clean}`, { signal: ctrl.signal });
      const data = await res.json().catch(() => ({}));
      if (joinReq.current !== ctrl) return;
      if (!res.ok || !data.exists) throw new Error(data.error || 'Room not found. Check the 4-letter code on the TV.');
      joinReq.current = null;
      location.href = `/join/${clean}`;
    } catch (err) {
      if (joinReq.current !== ctrl || err?.name === 'AbortError') return;
      joinReq.current = null;
      setError(err.message || 'Could not find that room.');
      setJoining(false);
    }
  }

  return html`<div class="home-shell">
    <div class="home-band" aria-hidden="true"></div>
    <${PartyLights} />
    <main class="home">
      <header class="home-hero">
        <div class="ny-ambient" aria-hidden="true">
          <i class="ny-orb o1"></i><i class="ny-orb o2"></i><i class="ny-orb o3"></i><i class="ny-orb o4"></i>
          <i class="ny-twinkle t1">✦</i><i class="ny-twinkle t2">★</i><i class="ny-twinkle t3">✦</i>
          <i class="ny-twinkle t4">★</i><i class="ny-twinkle t5">✦</i><i class="ny-twinkle t6">★</i>
        </div>
        <div class="home-icons" aria-hidden="true">
          <${Knit} name="tree" color="#F7ECD6" />
          <${Knit} name="star" color="#E8B23A" />
          <${Knit} name="husky" color="#F7ECD6" />
        </div>
        <h1>${BRAND_TITLE}</h1>
        <${Slogan} showDanceFloor=${true} />
        <p class="home-sub">One room code connects up to ${MAX_TVS} TVs and ${MAX_PLAYERS} players, even in different homes.</p>
      </header>

      <section class="home-cards">
        <div class="patch home-card">
          <div class="home-card-head">
            <${Knit} name="gift" color="#8E1F2F" />
            <div>
              <h2>Host a Family Party</h2>
              <p>Start one room on the main TV or laptop. Share its four letters with everyone.</p>
            </div>
          </div>
          <button type="button" class="primary" disabled=${hosting} onClick=${hostParty}>
            ${hosting ? (waking ? 'Waking up the party server…' : 'Setting up your room…') : 'Start Big Screen'}
          </button>
          ${hosting && waking && html`<p class="home-wait" role="status">
            <span>This can take up to a minute when the server wakes up.</span>
            <button type="button" class="link-btn" onClick=${cancelHost}>Cancel</button>
          </p>`}
          ${resume && html`<button type="button" class="secondary resume-party" onClick=${resumeParty}>Resume Party ${resume.code}</button>`}
        </div>

        <form class="patch home-card" onSubmit=${joinParty}>
          <div class="home-card-head">
            <${Knit} name="bell" color="#1E4B3B" />
            <div>
              <h2>Join a Party</h2>
              <p>Scan the QR code or enter the four letters to play on your phone. On another big screen, choose Join on TV.</p>
            </div>
          </div>
          <div class="code-row">
            <input
              class="code-input"
              value=${code}
              onInput=${(e) => { setCode(normalizeRoom(e.target.value)); setError(''); }}
              maxlength="4"
              autocomplete="off"
              autocapitalize="characters"
              spellcheck="false"
              placeholder="CODE"
              aria-label="4-letter room code"
            />
            <button class="secondary" disabled=${joining || code.length !== 4}>
              ${joining ? 'Checking…' : 'Join'}
            </button>
          </div>
          <a class="join-tv-link" href=${code.length === 4 ? `/screen#${code}` : '/screen'}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="13" rx="2" /><path d="M8 21h8m-4-3v3" /></svg>
            Join on TV
          </a>
        </form>
      </section>

      ${error && html`<p class="home-error" role="alert">${error}</p>`}

      <section class="home-games">
        <h2>${GAME_LIST.length} Christmas Party Games Inside</h2>
        <p class="home-picture-note">The first eight games use pictures and sounds so kids can play along without reading.</p>
        <ul class="home-game-grid">
          ${GAME_LIST.map(([id, g]) => html`<li key=${id} class="patch mini-game">
            <${Knit} name=${g.icon} color="#8E1F2F" />
            <div>
              <strong>${g.title}</strong>
              <small>${g.blurb}</small>
            </div>
          </li>`)}
        </ul>
      </section>
    </main>
  </div>`;
}

render(html`<${Home} />`, document.getElementById('app'));
