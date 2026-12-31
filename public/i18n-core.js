import { LANGUAGES, UI, formatOrdinal, formatPlace, formatList } from './i18n-ui.js';

export { LANGUAGES };

const VALID = new Set(LANGUAGES.map((l) => l.code));
const STORAGE_KEY = 'samia-lang';

export function isPhoneEnv() {
  if (typeof document === 'undefined') return true;
  return !!document.body?.classList.contains('phone');
}

function readStoredLang() {
  if (typeof localStorage === 'undefined' || !isPhoneEnv()) return 'en';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return VALID.has(saved) ? saved : 'en';
  } catch {
    return 'en';
  }
}

let currentLang = readStoredLang();
const listeners = new Set();
const packs = {};
const loading = {};

function notify() {
  for (const fn of listeners) fn(currentLang);
}

export function applyDocumentLang(code = currentLang) {
  if (typeof document === 'undefined' || !isPhoneEnv()) return;
  const meta = LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];
  document.documentElement.lang = code === 'ar' ? 'ar-EG' : code;
  document.documentElement.dir = meta.dir;
}

function buildWhisperIndex(party) {
  const exact = new Map();
  const patterns = [];
  for (const [en, tr] of party?.whispers ?? []) {
    if (en.includes('{name}')) {
      const [pre, suf] = en.split('{name}');
      patterns.push({ pre, suf, tr });
    } else {
      exact.set(en, tr);
    }
  }
  return { exact, patterns };
}

export async function loadLangPacks(code) {
  if (!VALID.has(code) || code === 'en') return null;
  if (packs[code]) return packs[code];
  if (loading[code]) return loading[code];
  const loaders = {
    de: () => Promise.all([import('./lang-party-de.js'), import('./lang-bible-de.js')]),
    ar: () => Promise.all([import('./lang-party-ar.js'), import('./lang-bible-ar.js')]),
    pl: () => Promise.all([import('./lang-party-pl.js'), import('./lang-bible-pl.js')]),
  };
  loading[code] = loaders[code]()
    .then(([partyMod, bibleMod]) => {
      const party = partyMod.PARTY_CONTENT;
      const bible = bibleMod.BIBLE_CONTENT;
      const whisperIdx = buildWhisperIndex(party);
      const bookEntries = Object.entries(bible?.books ?? {}).sort((a, b) => b[0].length - a[0].length);
      packs[code] = { party, bible, whisperIdx, bookEntries };
      delete loading[code];
      notify();
      return packs[code];
    })
    .catch((err) => {
      delete loading[code];
      console.error(`Failed to load ${code} translations:`, err);
      return null;
    });
  return loading[code];
}

export function getLang() {
  return isPhoneEnv() ? currentLang : 'en';
}

export async function setLang(code) {
  if (!isPhoneEnv() || !VALID.has(code)) return;
  currentLang = code;
  if (typeof localStorage !== 'undefined') {
    try { localStorage.setItem(STORAGE_KEY, code); } catch { /* private window */ }
  }
  applyDocumentLang(code);
  notify();
  if (code !== 'en' && !packs[code]) await loadLangPacks(code);
}

export async function setTestLang(code) {
  if (!VALID.has(code)) return;
  currentLang = code;
  if (code !== 'en' && !packs[code]) await loadLangPacks(code);
}

export function subscribeLang(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

if (typeof document !== 'undefined' && isPhoneEnv()) {
  applyDocumentLang(currentLang);
  if (currentLang !== 'en') loadLangPacks(currentLang);
}

export const ui = () => UI[getLang()] ?? null;
export const pack = () => packs[getLang()] ?? null;
export const speechLang = () => (LANGUAGES.find((l) => l.code === getLang()) ?? LANGUAGES[0]).speech;

export const tOrd = (n) => formatOrdinal(getLang(), n);
export const tPlace = (n) => formatPlace(getLang(), n);
export const tList = (names) => formatList(getLang(), names);

export function tControl(label) {
  const u = ui();
  return u?.controls?.[label] ?? label;
}

export function tRule(gameId, fallback) {
  const u = ui();
  const tr = u?.rules?.[gameId];
  return tr ? { ...fallback, ...tr } : fallback;
}

export function tMode(game, modeObj) {
  if (!modeObj) return modeObj;
  const u = ui();
  const tr = u?.modes?.[game]?.[modeObj.id];
  return tr ? { ...modeObj, ...tr } : modeObj;
}

export function tTeamName(name) {
  if (!name) return name;
  return ui()?.teamNames?.[name] ?? name;
}

export function tAwardTitle(title) {
  return ui()?.awards?.[title] ?? title;
}

export function tServerError(msg) {
  const u = ui();
  if (!u || !msg) return msg;
  if (msg === 'Type a name first.') return u.errTypeName;
  if (msg === 'Type the 4-letter room code shown on the TV.') return u.errRoomCode4;
  if (msg === 'Room not found.') return u.errRoomNotFound;
  const taken = msg.match(/^(.+) is taken\. Add an initial\?$/);
  if (taken) return u.errTaken(taken[1]);
  const full = msg.match(/^The party is full \((\d+) players\)\.$/);
  if (full) return u.errFull(full[1]);
  return msg;
}

export function tServerNotice(msg) {
  const u = ui();
  if (!u || !msg) return msg;
  if (msg === 'Needs five letters') return u.wordleNeeds5;
  if (msg === 'Not in the word list') return u.wordleNotInList;
  if (msg === 'You tried that one') return u.wordleTriedThat;
  return msg;
}

export function tContent(str) {
  if (!str || getLang() === 'en') return str;
  return pack()?.party?.text?.[str] ?? str;
}

export function tWordleMeaning(word) {
  if (!word || getLang() === 'en') return null;
  return pack()?.party?.wordle?.[String(word).toLowerCase()] ?? null;
}

export function tJoes(questionId, featuredName, fallbackQuestion, fallbackChoices) {
  const p = pack()?.party;
  const entry = p?.joes?.[questionId];
  if (!entry || getLang() === 'en') return { question: fallbackQuestion, choices: fallbackChoices };
  return {
    question: entry.q.replace('{name}', () => featuredName),
    choices: entry.choices,
  };
}

const stripEndStop = (s) => String(s ?? '').replace(/[.!؟。]+$/, '');
const EXTRA_GUESTS = {
  de: { 'an elf': 'einem Elf', 'a snowman': 'einem Schneemann', 'a reindeer': 'einem Rentier', 'a penguin': 'einem Pinguin' },
  ar: { 'an elf': 'قزم الكريسماس', 'a snowman': 'رجل التلج', 'a reindeer': 'غزالة سانتا', 'a penguin': 'بطريق' },
  pl: { 'an elf': 'elf', 'a snowman': 'bałwan', 'a reindeer': 'renifer', 'a penguin': 'pingwin' },
};

function localizeWhisperName(name, party) {
  if (name === 'a cousin' && party?.cousin) return party.cousin;
  const extra = EXTRA_GUESTS[getLang()]?.[name];
  return extra ?? name;
}

export function tWhisper(str) {
  if (!str || getLang() === 'en') return str;
  const u = ui();
  if (str === 'A mystery Christmas surprise' || str === 'A Christmas mystery') {
    return u?.whispersMysteryFallback ?? str;
  }
  const p = pack();
  if (!p?.whisperIdx) return str;
  const { exact, patterns } = p.whisperIdx;
  if (exact.has(str)) return exact.get(str);
  for (const { pre, suf, tr } of patterns) {
    if (str.startsWith(pre) && str.endsWith(suf) && str.length > pre.length + suf.length) {
      const name = localizeWhisperName(str.slice(pre.length, suf.length ? str.length - suf.length : str.length), p.party);
      return tr.replaceAll('{name}', () => name);
    }
  }
  // "... at <name>’s party." variation (both Little Joes and 50-player expanded deals)
  const partyMatch = str.match(/^(.+) at (.+)[’']s party\.$/);
  if (partyMatch && p.party?.whispersAtParty) {
    const baseEn = `${partyMatch[1]}.`;
    let baseTr = exact.get(baseEn);
    if (!baseTr) {
      for (const { pre, suf, tr } of patterns) {
        if (baseEn.startsWith(pre) && baseEn.endsWith(suf) && baseEn.length > pre.length + suf.length) {
          const innerName = localizeWhisperName(baseEn.slice(pre.length, suf.length ? baseEn.length - suf.length : baseEn.length), p.party);
          baseTr = tr.replaceAll('{name}', () => innerName);
          break;
        }
      }
    }
    if (baseTr) {
      const hostName = localizeWhisperName(partyMatch[2], p.party);
      return p.party.whispersAtParty
        .replace('{scene}', () => stripEndStop(baseTr))
        .replaceAll('{name}', () => hostName);
    }
  }
  return str;
}

export function tRef(ref) {
  if (!ref || getLang() === 'en') return ref;
  const entries = pack()?.bookEntries;
  if (!entries) return ref;
  for (const [enBook, trBook] of entries) {
    if (ref === enBook) return trBook;
    if (ref.startsWith(`${enBook} `)) return `${trBook} ${ref.slice(enBook.length + 1)}`;
  }
  return ref;
}

export function tTriviaQuestion(question) {
  if (!question || getLang() === 'en') return question;
  return pack()?.bible?.trivia?.[question]?.q ?? question;
}

export function tTriviaOption(question, option) {
  if (!option || getLang() === 'en') return option;
  return pack()?.bible?.trivia?.[question]?.a?.[option] ?? option;
}

export function tTriviaNote(question, note) {
  if (!note || getLang() === 'en') return note;
  return pack()?.bible?.trivia?.[question]?.note ?? note;
}

export function tClue(str) {
  if (!str || getLang() === 'en') return str;
  return pack()?.bible?.clues?.[str] ?? str;
}
