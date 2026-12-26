// Original picture choices shared by the server and the two screen layouts.
export const FACTORY_PARTS = ['head', 'outfit', 'feet'];
export const FACTORY_CHOICES = {
  head: [
    { id: 'frog', label: 'Frog', icon: '🐸' },
    { id: 'cat', label: 'Cat', icon: '🐱' },
    { id: 'lion', label: 'Lion', icon: '🦁' },
    { id: 'robot', label: 'Robot', icon: '🤖' },
    { id: 'santa', label: 'Santa', icon: '🎅' },
    { id: 'duck', label: 'Duck', icon: '🦆' },
  ],
  outfit: [
    { id: 'astronaut', label: 'Space suit', icon: '🚀' },
    { id: 'tutu', label: 'Ballet tutu', icon: '🩰' },
    { id: 'chef', label: 'Chef coat', icon: '🧑‍🍳' },
    { id: 'hero', label: 'Superhero cape', icon: '🦸' },
    { id: 'pineapple', label: 'Pineapple costume', icon: '🍍' },
    { id: 'pajamas', label: 'Striped pajamas', icon: '🌙' },
  ],
  feet: [
    { id: 'rollers', label: 'Roller skates', icon: '🛼' },
    { id: 'flippers', label: 'Diving flippers', icon: '🤿' },
    { id: 'rockets', label: 'Rocket boots', icon: '🚀' },
    { id: 'socks', label: 'Spotty socks', icon: '🧦' },
    { id: 'cowboy', label: 'Cowboy boots', icon: '🤠' },
    { id: 'bunnies', label: 'Bunny slippers', icon: '🐰' },
  ],
};
export const FACTORY_LABELS = { head: 'Choose a head', outfit: 'Choose an outfit', feet: 'Choose some shoes' };

export const factoryChoices = (part, mode) => typeof part === 'string' && Object.hasOwn(FACTORY_CHOICES, part)
  ? FACTORY_CHOICES[part].slice(0, mode === 'kids' ? 3 : 6) : [];
