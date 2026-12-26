// The home page, the two types of lobby and the server use the same titles
// and player limits. Only public instructions belong here, never round data.
export const PICTURE_GAMES = {
  boat: {
    title: 'Don’t Tip the Nile Boat!', min: 2, icon: 'boat',
    blurb: 'Pick a side for your animal. Can everyone stay afloat?',
    steps: ['Pick a side for your animal.', 'Match the weight dots on both sides to score.', 'If the boat tips, stay or switch sides once.'],
    family: 'Balance different animals', kids: 'A gentler ride',
  },
  factory: {
    title: 'Silly Santa Factory', min: 3, icon: 'factory',
    blurb: 'Mix up heads, outfits and shoes. Vote for the funniest Santa.',
    steps: ['Pick a head, an outfit and shoes in secret.', 'Watch everyone’s creations strut down the runway.', 'Tap a heart. The winning designers score together.'],
    family: 'A full wardrobe', kids: 'Fewer choices',
  },
  hide: {
    title: 'Hide from Kimo', min: 3, icon: 'hide',
    blurb: 'Hide an elf or send Kimo to sniff out your family.',
    steps: ['Pick a hiding spot for your elf.', 'The seeker sends Kimo to one spot.', 'Score for finding elves or staying hidden.'],
    family: 'Take turns seeking', kids: 'More time to hide',
  },
  mashup: {
    title: 'Mystery Sound Mashup', min: 2, icon: 'mashup',
    blurb: 'Listen for an animal and an instrument. Tap both pictures.',
    steps: ['Tap a picture here to learn its sound.', 'In the game, pick the animal and the instrument.', 'Each match scores. Tap play to hear both again.'],
    family: 'More sounds to choose from', kids: 'Fewer sound choices',
  },
  snack: {
    title: 'Kimo’s Midnight Snack', min: 2, icon: 'snack',
    blurb: 'Watch the tray. What did Kimo sneak away with?',
    steps: ['Remember the snacks on the tray.', 'Kimo grabs a bite in the dark.', 'Tap the missing snack or snacks.'],
    family: 'One or two missing', kids: 'Just one missing',
  },
  echo: {
    title: 'Jingle Echo', min: 2, icon: 'echo',
    blurb: 'Make a little tune. Can everyone copy it in order?',
    steps: ['The leader taps a tune.', 'Watch the pictures light up on the TV.', 'Copy the order. A perfect round adds a beat.'],
    family: 'Start with three beats', kids: 'Start with two beats',
  },
  mitten: {
    title: 'The Lonely Mitten', min: 2, icon: 'lonelyMitten',
    blurb: 'Only one patch has no twin. Can you spot it?',
    steps: ['Look at the patches on the mittens.', 'Match each shape with its twin.', 'Tap the shape that appears only once.'],
    family: 'Start with five mittens', kids: 'Start with three mittens',
  },
  hunt: {
    title: 'Two-Home Treasure Hunt', min: 2, icon: 'hunt',
    blurb: 'Find the object together. Both homes can earn a bonus.',
    steps: ['Pick the same house as the people beside you.', 'Find it or mime it. You can show it on a video call.', 'One check per home. Get a bonus when both are ready.'],
    family: 'Five finds', kids: 'Four finds',
  },
};

export const isPictureGame = (id) => typeof id === 'string' && Object.hasOwn(PICTURE_GAMES, id);
