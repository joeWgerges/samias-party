// Choice names are also spoken by assistive technology. The clues themselves
// are synthesized locally, with no microphone permission or audio downloads.
export const MASHUP_ANIMALS = Object.freeze([
  Object.freeze({ id: 'bird', icon: '🐦', name: 'Bird', color: '#91cbd8' }),
  Object.freeze({ id: 'bee', icon: '🐝', name: 'Bee', color: '#f1cc59' }),
  Object.freeze({ id: 'dog', icon: '🐶', name: 'Dog', color: '#dcb588' }),
  Object.freeze({ id: 'cat', icon: '🐱', name: 'Cat', color: '#e9b18f' }),
  Object.freeze({ id: 'cow', icon: '🐮', name: 'Cow', color: '#d2d5dc' }),
]);

export const MASHUP_INSTRUMENTS = Object.freeze([
  Object.freeze({ id: 'bell', icon: '🔔', name: 'Bell', color: '#edc760' }),
  Object.freeze({ id: 'drum', icon: '🥁', name: 'Drum', color: '#d98e8d' }),
  Object.freeze({ id: 'piano', icon: '🎹', name: 'Piano', color: '#c4cbd8' }),
  Object.freeze({ id: 'horn', icon: '🎺', name: 'Trumpet', color: '#e0b548' }),
  Object.freeze({ id: 'clap', icon: '👏', name: 'Clapping hands', color: '#e6b492' }),
]);

export const MASHUP_CUES = Object.freeze([...MASHUP_ANIMALS, ...MASHUP_INSTRUMENTS]);
export const mashupItem = id => MASHUP_CUES.find(item => item.id === id);
