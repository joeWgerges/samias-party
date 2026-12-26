export const WHISPERS_MODES = {
  classic: { title: 'Family Classic', label: 'Family Classic', authorMs: 25000, drawMs: 45000, guessMs: 25000 },
  little: { title: 'Little Joes', label: 'Little Joes', authorMs: 25000, drawMs: 60000, guessMs: 40000 },
  chaos: { title: 'Absolute Chaos', label: 'Absolute Chaos', authorMs: 25000, drawMs: 45000, guessMs: 25000 },
};
// Same value for a submitted drawing, a submitted guess or a vote received.
export const WHISPER_POINTS = 50;
export const WHISPERS_REACTIONS = {
  laugh: { icon: '😂', label: 'Hilarious' }, shock: { icon: '😱', label: 'What?!' },
  clap: { icon: '👏', label: 'Great drawing' }, cry: { icon: '🤣', label: 'I’m crying' },
  love: { icon: '❤️', label: 'Love it' }, how: { icon: '🤔', label: 'How?!' },
};

// Large TV rooms rotate readable pages against the same server timestamp.
export const WHISPERS_PAGE_MS = 8000;
export function whisperPage(items, now, startedAt, size) {
  const pages = Math.max(1, Math.ceil(items.length / size));
  const page = Math.floor(Math.max(0, now - startedAt) / WHISPERS_PAGE_MS) % pages;
  return { items: items.slice(page * size, (page + 1) * size), page, pages,
    first: page * size + 1, last: Math.min(items.length, (page + 1) * size) };
}
