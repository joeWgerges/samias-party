import { html, useState, useEffect } from '/vendor/preact.js';
import { LANGUAGES, getLang, setLang, subscribeLang, isPhoneEnv } from '/i18n-core.js';

export * from '/i18n-core.js';

export function useLang() {
  const [, setTick] = useState(0);
  useEffect(() => subscribeLang(() => setTick((n) => n + 1)), []);
  return getLang();
}

/** Language selector buttons shown on the mobile Join screen with entering the name. */
export function LangPicker({ label }) {
  const lang = useLang();
  if (!isPhoneEnv()) return null;
  return html`<div class="lang-picker" role="group" aria-label=${label || 'Language'}>
    <span class="lang-label">${label || 'Language'}</span>
    <div class="lang-pills">
      ${LANGUAGES.map((l) => html`<button
        key=${l.code}
        type="button"
        class=${`lang-pill ${lang === l.code ? 'active' : ''}`}
        lang=${l.code === 'ar' ? 'ar-EG' : l.code}
        dir=${l.dir}
        aria-pressed=${lang === l.code}
        onClick=${() => setLang(l.code)}
      >${l.label}</button>`)}
    </div>
  </div>`;
}

/** Compact floating language switcher on mobile after joining (hidden during fast reflex touch pads). */
export function LangSwitch() {
  const lang = useLang();
  const [open, setOpen] = useState(false);
  if (!isPhoneEnv()) return null;
  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];
  return html`<div class=${`lang-float ${open ? 'open' : ''}`} dir="ltr">
    ${open && html`<div class="lang-menu" role="group" aria-label="Language">
      ${LANGUAGES.map((l) => html`<button
        key=${l.code}
        type="button"
        class=${lang === l.code ? 'active' : ''}
        lang=${l.code === 'ar' ? 'ar-EG' : l.code}
        dir=${l.dir}
        aria-pressed=${lang === l.code}
        onClick=${() => { setLang(l.code); setOpen(false); }}
      >${l.label}</button>`)}
    </div>`}
    <button
      type="button"
      class="lang-toggle"
      aria-label="Change language"
      aria-expanded=${open}
      onClick=${() => setOpen((v) => !v)}
    >🌐 ${current.short}</button>
  </div>`;
}
