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
  const [success, setSuccess] = useState(false);
  const [action, setAction] = useState(null);
  const dialog = useRef(null);
  const startedWith = useRef(0);
  const pending = screens?.pending;
  const remaining = useSeconds(pending?.expiresAt);
  const awaiting = Boolean(pending && remaining > 0);
  const total = screens?.total ?? 0;
  const connected = screens?.connected ?? 0;
  const limit = screens?.limit ?? 3;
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
  }, [pending?.id]);
  useEffect(() => {
    if (!open) return;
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
    if (!awaiting || action) return;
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
    send({ t: 'revokeScreens' });
    setConfirmRevoke(false); setSuccess(false); setAction(null);
    setNotice('Extra TVs disconnected. They can ask to join again with the same room code.');
  }

  if (!screens) return null;
  return html`<div class="screen-sharing">
    <button class="screen-share-button" type="button" onClick=${show}><${TVIcon} /><span>Connect another TV</span></button>
    ${total > 0 && html`<span class="screen-share-count">${connected} of ${total} extra ${total === 1 ? 'TV' : 'TVs'} connected</span>`}
    <dialog ref=${dialog} class="screen-pair-dialog" aria-labelledby="screen-pair-title" aria-describedby="screen-pair-description" onCancel=${hide} onClose=${hide}>
      <div class="screen-pair-top"><span class="screen-pair-symbol"><${TVIcon} /></span><button class="screen-dialog-close" type="button" aria-label="Close TV pairing" onClick=${hide}>×</button></div>
      <h2 id="screen-pair-title">${confirmRevoke ? 'Disconnect extra TVs?' : awaiting ? 'Allow this TV?' : success ? 'Another TV is connected' : 'Connect another TV'}</h2>
      <p id="screen-pair-description">${confirmRevoke ? 'Every extra TV will leave this room. Everyone’s phones and the main TV will stay connected.' : awaiting ? 'Check that this name matches the one on the other TV before allowing it to join.' : success ? 'Both screens show the same game and scores. Your chosen admin controls the game.' : 'On the other TV, open this address and choose Join on TV. Enter the same room code, then allow its request here.'}</p>
      ${confirmRevoke ? html`<div class="screen-pair-actions"><button class="secondary" type="button" onClick=${revoke}>Yes, disconnect extra TVs</button><button class="screen-text-button" type="button" onClick=${() => setConfirmRevoke(false)}>Keep them connected</button></div>`
        : html`${awaiting ? html`<div class="screen-pair-approval"><p class="screen-request-name">${pending.label}</p><p class="screen-pair-expiry">Request expires in <span>${timeLeft(remaining)}</span></p><div class="screen-pair-actions"><button class="primary" type="button" disabled=${Boolean(action)} onClick=${() => answer('approveScreen')}>${action?.type === 'approveScreen' ? 'Allowing TV…' : 'Allow TV'}</button><button class="screen-text-button" type="button" disabled=${Boolean(action)} onClick=${() => answer('declineScreen')}>${action?.type === 'declineScreen' ? 'Declining…' : 'Decline'}</button></div></div>`
          : success ? html`<div class="screen-pair-success" role="status"><${Knit} name="star" color="#1E4B3B" /><p>Ready to play together</p></div>`
            : html`<div class="screen-pair-address"><a href=${screenUrl} target="_blank" rel="noopener noreferrer">${screenUrl.replace(/^https?:\/\//, '')}</a></div><div class="screen-pair-code-block"><p class="screen-room-code-label">Room code for TVs and phones</p><div class="screen-pair-code" aria-label=${`Room code ${code.split('').join(' ')}`}>${code}</div></div>${total >= limit && html`<p class="screen-pair-notice">All ${limit} extra TV places are in use. Disconnect extra TVs to make space.</p>`}`}
          ${pending && !awaiting && !success && html`<p class="screen-pair-notice">The last TV request expired. Ask the other TV to try again.</p>`}
          ${notice && html`<p class="screen-pair-notice" role="status">${notice}</p>`}
          ${screens.error && !notice && html`<p class="screen-pair-notice" role="status">${screens.error}</p>`}
          <div class="screen-pair-actions">
            ${!awaiting && !success && total < limit && html`<button class="secondary" type="button" onClick=${copyLink}>${copied ? 'TV link copied' : 'Copy TV link'}</button>`}
            ${success && total < limit && html`<button class="screen-text-button" type="button" onClick=${() => { setSuccess(false); setNotice(''); }}>Connect one more TV</button>`}
            <button class=${success ? 'primary' : 'screen-text-button'} type="button" onClick=${hide}>${success ? 'Done' : 'Close'}</button>
          </div>
          <p class="screen-pair-guidance">Everyone’s phones use the same room code. Choose one Admin on the main TV. For games that need talking or acting, keep a video call open.</p>
          ${total > 0 && html`<div class="screen-pair-management"><button type="button" onClick=${() => setConfirmRevoke(true)}>Disconnect all extra TVs</button></div>`}`}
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
      ${pending ? html`<div class="screen-join-waiting" role="status"><p>Ask someone at the main TV to allow this screen.</p><p class="screen-request-name">${pending.label}</p><p>Match this name on both TVs.</p><p class="screen-pair-expiry">${remaining > 0 ? `Request expires in ${timeLeft(remaining)}` : 'This request has expired. Cancel and try again.'}</p></div>${shownError && html`<p class="screen-join-error" role="alert">${shownError}</p>`}<button class="screen-text-button" type="button" onClick=${onCancel} disabled=${typeof onCancel !== 'function'}>Cancel request</button>`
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
