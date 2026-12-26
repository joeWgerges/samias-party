export const WHISPERS_MODES = {
  classic: { title: 'Family Classic', label: 'Family Classic', authorMs: 25000, drawMs: 45000, guessMs: 25000 },
  little: { title: 'Little Joes', label: 'Little Joes', authorMs: 25000, drawMs: 60000, guessMs: 40000 },
  chaos: { title: 'Absolute Chaos', label: 'Absolute Chaos', authorMs: 25000, drawMs: 45000, guessMs: 25000 },
};
export const WHISPERS_AWARDS = [
  { key: 'artist', title: 'Picasso of the Joes', points: 200, kind: 'drawing', icon: '🎨' },
  { key: 'comedian', title: 'Family Comedian', points: 200, kind: 'drawing', icon: '😂' },
  { key: 'translation', title: 'Lost in Translation', points: 150, kind: 'story', icon: '🤯' },
  { key: 'reader', title: 'Mind Reader', points: 150, kind: 'guess', icon: '🧠' },
  { key: 'story', title: 'Story of the Night', points: 200, kind: 'story', icon: '🏆' },
];
export const WHISPERS_REACTIONS = {
  laugh: { icon: '😂', label: 'Hilarious' }, shock: { icon: '😱', label: 'What?!' },
  clap: { icon: '👏', label: 'Great drawing' }, cry: { icon: '🤣', label: 'I’m crying' },
  love: { icon: '❤️', label: 'Love it' }, how: { icon: '🤔', label: 'How?!' },
};
