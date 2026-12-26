import { MAX_EXTRA_TVS } from '/room-limits.js';
import { html, useState, useEffect, useRef } from '/vendor/preact.js';
import { Knit, useSeconds, BRAND_TITLE } from '/shared.js';

const roomCode = value => String(value ?? '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
const timeLeft = seconds => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

function TVIcon() {
  return html`<svg class="screen-tv-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="13" rx="2" /><path d="M8 21h8m-4-3v3" /></svg>`;
}

/** The main TV approves each display that asks to join the same room. */
export function ScreenSharing({ view, send }) {
  const screens = view.screens;
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [copied, setCopied] = useState(false);
  const [confirmRevoke, setConfirmRevoke] = useState(false);
  const [readyId, setReadyId] = useState(null);
  const [success, setSuccess] = useState(false);
  const [action, setAction] = useState(null);
  const dialog = useRef(null);
  const startedWith = useRef(0);
  const pending = screens?.pending;
  const remaining = useSeconds(pending?.expiresAt);
  const awaiting = Boolean(pending && remaining > 0);
  const total = screens?.total ?? 0;
  const connected = screens?.connected ?? 0;
  const limit = screens?.limit ?? MAX_EXTRA_TVS;
  const offline = Math.max(0, total - connected);
  const full = total + (pending ? 1 + (pending.waiting ?? 0) : 0) >= limit;
  const count = `${connected + 1} of ${limit + 1} TVs connected`;
  const forget = confirmRevoke === 'offline';
  const canAnswer = awaiting && !action && readyId === pending.id;
  const code = roomCode(view.roomCode);
  const screenUrl = `${location.origin}/screen`;

  function show() {
    startedWith.current = total;
    setOpen(true); setNotice(''); setCopied(false); setConfirmRevoke(false); setSuccess(false);
  }
  function hide() { setOpen(false); setConfirmRevoke(false); }
  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (open && !node.open) node.showModal();
    if (!open && node.open) node.close();
  }, [open]);
  useEffect(() => {
    if (!pending?.id) return;
    startedWith.current = total;
    setOpen(true); setSuccess(false); setAction(null); setConfirmRevoke(false); setNotice('');
    // Don't let a double tap approve the next household by accident.
    const timer = setTimeout(() => setReadyId(pending.id), 350);
    return () => clearTimeout(timer);
  }, [pending?.id]);
  useEffect(() => {
    if (!open || pending) return;
    if (total > startedWith.current) {
      setSuccess(true); setAction(null); setNotice(''); setConfirmRevoke(false);
      startedWith.current = total;
    } else if (action && pending?.id !== action.id) {
      setNotice(action.type === 'declineScreen' ? 'TV request declined.' : 'The TV request ended. Ask the other TV to try again.');
      setAction(null);
    }
    if (screens?.error) { setAction(null); setNotice(screens.error); }
  }, [total, pending?.id, screens?.error, open]);
  useEffect(() => {
    if (!action) return;
    const timer = setTimeout(() => { setAction(null); setNotice('Check the connection and try again.'); }, 10_000);
    return () => clearTimeout(timer);
  }, [action]);
  useEffect(() => () => { dialog.current?.close(); }, []);

  function answer(type) {
    if (!canAnswer) return;
    setNotice(''); setAction({ type, id: pending.id });
    send({ t: type, id: pending.id });
  }
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(`${screenUrl}#${code}`);
      setCopied(true); setNotice('');
    } catch { setNotice('Open the address below on the other TV and enter the room code.'); }
  }
  function revoke() {
    send({ t: forget ? 'forgetOfflineScreens' : 'revokeScreens' });
    setConfirmRevoke(false); setSuccess(false); setAction(null);
    setNotice(forget ? 'Offline TVs can request access again with the same code.' :
      'Extra TVs disconnected. They can ask to join again with the same room code.');
  }

  if (!screens) return null;
  const heading = confirmRevoke ? (forget ? 'Free offline TV spots?' : 'Disconnect extra TVs?')
    : awaiting ? 'Allow this TV?' : success ? 'Another TV is connected' : full ? 'Manage TVs' : 'Connect another TV';
  const description = confirmRevoke
    ? (forget ? 'Offline TVs will need approval to rejoin. Connected TVs and phones stay in the party.'
      : 'Every extra TV will leave this room. Everyone’s phones and the main TV will stay connected.')
    : awaiting ? 'Check that this name matches the one on the TV you want to add.'
    : success ? 'All connected TVs show the same game and scores. Your chosen admin controls the game.'
    : full ? (offline ? 'Some spots are saved for offline TVs. You can free them to add other screens.'
      : 'All TV spots are in use. On a TV you want to replace, choose Disconnect this TV.')
    : 'Open this address on each extra TV. Enter the same room code and approve each request here.';

  return html`<div class="screen-sharing">
    <button class="screen-share-button" type="button" onClick=${show}><${TVIcon} /><span>${full ? 'Manage TVs' : 'Connect another TV'}</span></button>
    <span class="screen-share-count" aria-live="polite">${count}</span>
    <dialog ref=${dialog} class="screen-pair-dialog" aria-labelledby="screen-pair-title" aria-describedby="screen-pair-description" onCancel=${hide} onClose=${hide}>
      <div class="screen-pair-top"><span class="screen-pair-symbol"><${TVIcon} />${count}</span><button class="screen-dialog-close" type="button" aria-label="Close TV pairing" onClick=${hide}>×</button></div>
      <h2 id="screen-pair-title">${heading}</h2>
      <p id="screen-pair-description">${description}</p>
      ${confirmRevoke ? html`<div class="screen-pair-actions">
        <button class="secondary" type="button" onClick=${revoke}>${forget ? 'Yes, free offline spots' : 'Yes, disconnect extra TVs'}</button>
        <button class="screen-text-button" type="button" onClick=${() => setConfirmRevoke(false)}>Cancel</button>
      </div>` : html`
        ${awaiting ? html`<div class="screen-pair-approval" key=${pending.id}>
          <p class="screen-request-name" aria-live="polite">${pending.label}</p>
          <p class="screen-pair-expiry">Request expires in <span>${timeLeft(remaining)}</span>${pending.waiting > 0 && ` · ${pending.waiting} more waiting`}</p>
          <div class="screen-pair-actions">
            <button class="primary" type="button" disabled=${!canAnswer} onClick=${() => answer('approveScreen')}>${action?.type === 'approveScreen' ? 'Allowing TV…' : 'Allow TV'}</button>
            <button class="screen-text-button" type="button" disabled=${!canAnswer} onClick=${() => answer('declineScreen')}>${action?.type === 'declineScreen' ? 'Declining…' : 'Decline'}</button>
          </div>
        </div>` : success ? html`<div class="screen-pair-success" role="status"><${Knit} name="star" color="#1E4B3B" />
          <p>${connected === limit ? 'All TVs are connected!' : 'Ready to play together'}</p></div>`
          : !full && html`<div class="screen-pair-address"><a href=${screenUrl} target="_blank" rel="noopener noreferrer">${screenUrl.replace(/^https?:\/\//, '')}</a></div>
            <div class="screen-pair-code-block"><p class="screen-room-code-label">Room code for TVs and phones</p>
              <p class="screen-pair-code" aria-label=${`Room code ${code.split('').join(' ')}`}>${code}</p>
            </div>`}
        ${pending && !awaiting && !success && html`<p class="screen-pair-notice">The last TV request expired. Ask the other TV to try again.</p>`}
        ${(notice || screens.error) && html`<p class="screen-pair-notice" role="status">${notice || screens.error}</p>`}
        <div class="screen-pair-actions">
          ${!awaiting && !success && !full && html`<button class="secondary" type="button" onClick=${copyLink}>${copied ? 'TV link copied' : 'Copy TV link'}</button>`}
          ${success && !full && html`<button class="screen-text-button" type="button" onClick=${() => { setSuccess(false); setNotice(''); }}>Connect one more TV</button>`}
          <button class=${success ? 'primary' : 'screen-text-button'} type="button" onClick=${hide}>${success ? 'Done' : 'Close'}</button>
        </div>
        <p class="screen-pair-guidance">The main TV counts as one screen. Phones use the same code and have separate player spots. Choose one Admin on the main TV.</p>
        ${total > 0 && html`<div class="screen-pair-management">
          ${offline > 0 && html`<button type="button" onClick=${() => setConfirmRevoke('offline')}>Free offline TV spots (${offline})</button>`}
          <button type="button" onClick=${() => setConfirmRevoke('all')}>Disconnect all extra TVs</button>
        </div>`}
      `}
    </dialog>
  </div>`;
}

/** Every household uses the same room code and waits for the main TV's approval. */
export function ScreenJoin({ onConnect, error, busy = false, initialCode = '', pending, onCancel }) {
  const [code, setCode] = useState(() => roomCode(initialCode));
  const [localError, setLocalError] = useState('');
  const remaining = useSeconds(pending?.expiresAt);
  function submit(event) {
    event.preventDefault();
    if (busy || pending) return;
    if (code.length !== 4) { setLocalError('Enter the four-letter room code from the main TV.'); return; }
    setLocalError(''); onConnect(code);
  }
  const shownError = localError || error;
  return html`<main class="screen-join-page">
    <div class="screen-join-brand"><${Knit} name="gift" color="#E8B23A" /><p>${BRAND_TITLE}</p></div>
    <section class="patch screen-join-panel" aria-labelledby="screen-join-title">
      <span class="screen-join-icon"><${TVIcon} /></span>
      <h1 id="screen-join-title">${pending ? 'Waiting for the main TV' : 'Join on TV'}</h1>
      ${pending ? html`<div class="screen-join-waiting" role="status"><p>The main TV approves each request in turn.</p><p class="screen-request-name">${pending.label}</p><p>Match this name on both TVs.</p><p class="screen-pair-expiry">${pending.ahead > 0
          ? `${pending.ahead} ${pending.ahead === 1 ? 'TV' : 'TVs'} ahead of you. Keep this page open.`
          : remaining > 0 ? `Request expires in ${timeLeft(remaining)}` : 'This request has expired. Cancel and try again.'}</p></div>${shownError && html`<p class="screen-join-error" role="alert">${shownError}</p>`}<button class="screen-text-button" type="button" onClick=${onCancel} disabled=${typeof onCancel !== 'function'}>Cancel request</button>`
        : html`<p>Enter the same room code shown on the main TV. Someone there will approve this screen.</p><form onSubmit=${submit}>
          <label for="screen-pair-input">Room code</label>
          <input id="screen-pair-input" type="text" inputmode="text" autocomplete="off" enterkeyhint="go" autocapitalize="characters" spellcheck="false" placeholder="ABCD" value=${code} maxlength="12" disabled=${busy} aria-describedby="screen-code-hint" aria-invalid=${Boolean(shownError)} onInput=${event => { setCode(roomCode(event.target.value)); setLocalError(''); }} />
          <small id="screen-code-hint">Four letters. TVs and phones use one room code.</small>
          ${shownError && html`<p class="screen-join-error" role="alert">${shownError}</p>`}
          <button class="primary" type="submit" disabled=${busy || code.length !== 4}>${busy ? 'Asking the main TV…' : 'Connect TV'}</button>
        </form><p class="screen-join-explain">The game and scores will match the main TV. Everyone plays on their own phone.</p>`}
      <nav class="screen-join-links" aria-label="Other ways to join"><a href="/join">Joining on a phone?</a><a href="/">Back to home</a></nav>
    </section>
  </main>`;
}

/** Extra screens can leave without changing the party on other devices. */
export function ScreenBadge({ onLeave }) {
  const [confirming, setConfirming] = useState(false);
  return html`<div class="screen-display-badge">
    <span><${TVIcon} />Extra TV · Connected</span>
    ${confirming ? html`<div class="screen-leave-confirm" role="group" aria-label="Disconnect this TV"><p>Leave this room on this TV?</p><button type="button" onClick=${onLeave}>Yes, disconnect</button><button type="button" onClick=${() => setConfirming(false)}>Stay connected</button></div>`
      : html`<button type="button" onClick=${() => setConfirming(true)}>Disconnect this TV</button>`}
  </div>`;
}
