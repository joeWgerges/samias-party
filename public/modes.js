import { PICTURE_GAMES } from './picture-catalog.js';

// Ordered by default choice. This small list is shared with the server so that
// only the choices actually offered on the setup screen can start a game.
export const MODES = {
  ...Object.fromEntries(Object.entries(PICTURE_GAMES).map(([id, game]) => [id, [
    { id: 'family', title: 'Family', description: game.family },
    { id: 'kids', title: 'Kids', description: game.kids },
  ]])),
  whispers: [
    { id: 'classic', title: 'Family Classic', description: 'Family, Christmas and Egyptian stories' },
    { id: 'little', title: 'Little Joes', description: 'Easy ideas, bigger tools and extra time' },
    { id: 'chaos', title: 'Absolute Chaos', description: 'The silliest combinations in the deck' },
  ],
  trivia: [
    { id: 'christmas', title: 'Christmas', description: 'The original Christmas collection' },
    { id: 'family', title: 'Family', description: 'Stories from both Testaments' },
    { id: 'fun', title: 'Funny Bible Facts', description: 'Surprising stories and silly options' },
    { id: 'kids', title: 'Kids', description: 'Short questions, three choices and read-aloud' },
  ],
  clues: [
    { id: 'mixed', title: 'People & Places', description: 'A mix of both kinds of mystery' },
    { id: 'people', title: 'People', description: 'Who am I?' },
    { id: 'places', title: 'Places', description: 'Where am I?' },
  ],
};

export const findMode = (game, id) => MODES[game]?.find((m) => m.id === id);
