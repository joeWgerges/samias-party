import { shuffle } from './util.js';

// Original family drawing prompts. Render {name} as a joined player's name.
export const WHISPERS_PROMPTS = [
  {"id":1,"category":"The Joes Family","text":"Teta riding a motorcycle to church.","easy":false,"chaos":true},
  {"id":2,"category":"The Joes Family","text":"{name} hiding inside a Christmas present.","easy":false,"chaos":true},
  {"id":3,"category":"The Joes Family","text":"{name} teaching a chicken how to dance.","easy":false,"chaos":true},
  {"id":4,"category":"The Joes Family","text":"{name} flying on a giant pizza.","easy":false,"chaos":true},
  {"id":5,"category":"The Joes Family","text":"{name} sleeping inside the refrigerator.","easy":false,"chaos":true},
  {"id":6,"category":"The Joes Family","text":"{name} racing Santa on a bicycle.","easy":false,"chaos":true},
  {"id":7,"category":"The Joes Family","text":"Teta wearing a crown made of cookies.","easy":false,"chaos":true},
  {"id":8,"category":"The Joes Family","text":"{name} building a snowman in the kitchen.","easy":false,"chaos":true},
  {"id":9,"category":"The Joes Family","text":"{name} walking a pet penguin.","easy":false,"chaos":true},
  {"id":10,"category":"The Joes Family","text":"{name} carrying a cake bigger than the sofa.","easy":false,"chaos":true},
  {"id":11,"category":"The Joes Family","text":"{name} playing drums on cooking pots.","easy":false,"chaos":true},
  {"id":12,"category":"The Joes Family","text":"{name} taking a family photo with a giraffe.","easy":false,"chaos":true},
  {"id":13,"category":"The Joes Family","text":"Teta driving a bus full of teddy bears.","easy":false,"chaos":true},
  {"id":14,"category":"The Joes Family","text":"{name} wrapping a present with spaghetti.","easy":false,"chaos":true},
  {"id":15,"category":"The Joes Family","text":"{name} riding a giant rubber duck.","easy":false,"chaos":true},
  {"id":16,"category":"The Joes Family","text":"{name} making pancakes for a dinosaur.","easy":false,"chaos":true},
  {"id":17,"category":"The Joes Family","text":"{name} dancing with a snowman.","easy":false,"chaos":true},
  {"id":18,"category":"The Joes Family","text":"{name} hiding under a mountain of pillows.","easy":false,"chaos":true},
  {"id":19,"category":"The Joes Family","text":"Teta serving dinner to a friendly alien.","easy":false,"chaos":true},
  {"id":20,"category":"The Joes Family","text":"{name} walking into the party dressed as a Christmas tree.","easy":false,"chaos":true},
  {"id":21,"category":"Egyptian Family Life","text":"Teta cooking molokhia on the moon.","easy":false,"chaos":true},
  {"id":22,"category":"Egyptian Family Life","text":"A camel eating a giant plate of koshari.","easy":false,"chaos":true},
  {"id":23,"category":"Egyptian Family Life","text":"Santa delivering presents in a tuk-tuk.","easy":false,"chaos":true},
  {"id":24,"category":"Egyptian Family Life","text":"A pharaoh eating macarona béchamel.","easy":false,"chaos":true},
  {"id":25,"category":"Egyptian Family Life","text":"A chicken dancing at an Egyptian wedding.","easy":false,"chaos":true},
  {"id":26,"category":"Egyptian Family Life","text":"Teta chasing a camel with a wooden spoon.","easy":false,"chaos":true},
  {"id":27,"category":"Egyptian Family Life","text":"A snowman sailing a tiny boat on the Nile.","easy":false,"chaos":true},
  {"id":28,"category":"Egyptian Family Life","text":"{name} carrying a pyramid made of kahk cookies.","easy":false,"chaos":true},
  {"id":29,"category":"Egyptian Family Life","text":"A camel wearing an enormous Christmas sweater.","easy":false,"chaos":true},
  {"id":30,"category":"Egyptian Family Life","text":"A sphinx blowing a bubble with chewing gum.","easy":false,"chaos":true},
  {"id":31,"category":"Egyptian Family Life","text":"An elf selling mango juice from a cart.","easy":false,"chaos":true},
  {"id":32,"category":"Egyptian Family Life","text":"{name} flying over the Pyramids on a loaf of baladi bread.","easy":false,"chaos":true},
  {"id":33,"category":"Egyptian Family Life","text":"A penguin carrying a tray of basbousa.","easy":false,"chaos":true},
  {"id":34,"category":"Egyptian Family Life","text":"Teta rowing a boat with two giant spoons.","easy":false,"chaos":true},
  {"id":35,"category":"Egyptian Family Life","text":"A camel playing football with a watermelon.","easy":false,"chaos":true},
  {"id":36,"category":"Egyptian Family Life","text":"{name} building a sandcastle shaped like a pyramid.","easy":false,"chaos":true},
  {"id":37,"category":"Egyptian Family Life","text":"Santa riding a tram full of presents in Alexandria.","easy":false,"chaos":true},
  {"id":38,"category":"Egyptian Family Life","text":"A pharaoh taking a selfie with a snowman.","easy":false,"chaos":true},
  {"id":39,"category":"Egyptian Family Life","text":"A giant plate of mahshi growing on a tree.","easy":false,"chaos":true},
  {"id":40,"category":"Egyptian Family Life","text":"{name} decorating a palm tree with colorful socks.","easy":false,"chaos":true},
  {"id":41,"category":"Christmas Chaos","text":"Santa getting stuck inside a washing machine.","easy":false,"chaos":true},
  {"id":42,"category":"Christmas Chaos","text":"A snowman eating hot soup.","easy":false,"chaos":true},
  {"id":43,"category":"Christmas Chaos","text":"A reindeer wearing high heels.","easy":false,"chaos":true},
  {"id":44,"category":"Christmas Chaos","text":"Christmas presents escaping from Santa.","easy":false,"chaos":true},
  {"id":45,"category":"Christmas Chaos","text":"Santa riding a giant banana.","easy":false,"chaos":true},
  {"id":46,"category":"Christmas Chaos","text":"An elf sleeping inside a Christmas stocking.","easy":false,"chaos":true},
  {"id":47,"category":"Christmas Chaos","text":"A Christmas tree wearing roller skates.","easy":false,"chaos":true},
  {"id":48,"category":"Christmas Chaos","text":"A gingerbread person building a house out of vegetables.","easy":false,"chaos":true},
  {"id":49,"category":"Christmas Chaos","text":"Santa delivering a present to the moon.","easy":false,"chaos":true},
  {"id":50,"category":"Christmas Chaos","text":"A snowman drying his scarf with a hair dryer.","easy":false,"chaos":true},
  {"id":51,"category":"Christmas Chaos","text":"A reindeer brushing Santa’s beard.","easy":false,"chaos":true},
  {"id":52,"category":"Christmas Chaos","text":"An elf decorating a cactus with candy canes.","easy":false,"chaos":true},
  {"id":53,"category":"Christmas Chaos","text":"Santa fishing for a Christmas stocking.","easy":false,"chaos":true},
  {"id":54,"category":"Christmas Chaos","text":"A snowman taking a bath in a teacup.","easy":false,"chaos":true},
  {"id":55,"category":"Christmas Chaos","text":"A tiny reindeer pulling an enormous sleigh.","easy":false,"chaos":true},
  {"id":56,"category":"Christmas Chaos","text":"A Christmas pudding wearing a crown.","easy":false,"chaos":true},
  {"id":57,"category":"Christmas Chaos","text":"Santa’s boots running away by themselves.","easy":false,"chaos":true},
  {"id":58,"category":"Christmas Chaos","text":"A penguin wrapping an elephant as a present.","easy":false,"chaos":true},
  {"id":59,"category":"Christmas Chaos","text":"{name} finding a friendly dragon under the Christmas tree.","easy":false,"chaos":true},
  {"id":60,"category":"Christmas Chaos","text":"A gingerbread house floating away on balloons.","easy":false,"chaos":true},
  {"id":61,"category":"Funny Animals","text":"A monkey brushing a crocodile’s teeth.","easy":false,"chaos":true},
  {"id":62,"category":"Funny Animals","text":"A penguin delivering pizza.","easy":false,"chaos":true},
  {"id":63,"category":"Funny Animals","text":"A giraffe trying to hide behind a tree.","easy":false,"chaos":true},
  {"id":64,"category":"Funny Animals","text":"A cow wearing wedding clothes.","easy":false,"chaos":true},
  {"id":65,"category":"Funny Animals","text":"A dinosaur riding a tiny bicycle.","easy":false,"chaos":true},
  {"id":66,"category":"Funny Animals","text":"A chicken playing football.","easy":false,"chaos":true},
  {"id":67,"category":"Funny Animals","text":"A rabbit pulling a carrot in a wagon.","easy":false,"chaos":true},
  {"id":68,"category":"Funny Animals","text":"A turtle winning a race against a rocket.","easy":false,"chaos":true},
  {"id":69,"category":"Funny Animals","text":"A cat wearing a chef’s hat.","easy":false,"chaos":true},
  {"id":70,"category":"Funny Animals","text":"A dog walking a tiny elephant.","easy":false,"chaos":true},
  {"id":71,"category":"Funny Animals","text":"A sheep jumping on a trampoline.","easy":false,"chaos":true},
  {"id":72,"category":"Funny Animals","text":"A frog eating spaghetti with a fork.","easy":false,"chaos":true},
  {"id":73,"category":"Funny Animals","text":"A lion having a bubble bath.","easy":false,"chaos":true},
  {"id":74,"category":"Funny Animals","text":"An octopus knitting eight socks.","easy":false,"chaos":true},
  {"id":75,"category":"Funny Animals","text":"A duck carrying an umbrella in the rain.","easy":false,"chaos":true},
  {"id":76,"category":"Funny Animals","text":"A hamster lifting a giant cheese.","easy":false,"chaos":true},
  {"id":77,"category":"Funny Animals","text":"A crocodile wearing pink slippers.","easy":false,"chaos":true},
  {"id":78,"category":"Funny Animals","text":"A kangaroo carrying a snowman in its pouch.","easy":false,"chaos":true},
  {"id":79,"category":"Funny Animals","text":"A parrot painting a picture of a banana.","easy":false,"chaos":true},
  {"id":80,"category":"Funny Animals","text":"A sleepy bear hugging a giant teddy bear.","easy":false,"chaos":true},
  {"id":81,"category":"Crazy Adventures","text":"A superhero afraid of a mouse.","easy":false,"chaos":true},
  {"id":82,"category":"Crazy Adventures","text":"An astronaut making pancakes on the moon.","easy":false,"chaos":true},
  {"id":83,"category":"Crazy Adventures","text":"A pirate searching for his missing socks.","easy":false,"chaos":true},
  {"id":84,"category":"Crazy Adventures","text":"A robot trying to eat spaghetti.","easy":false,"chaos":true},
  {"id":85,"category":"Crazy Adventures","text":"A giant baby climbing the Pyramids.","easy":false,"chaos":true},
  {"id":86,"category":"Crazy Adventures","text":"A wizard turning a car into a sandwich.","easy":false,"chaos":true},
  {"id":87,"category":"Crazy Adventures","text":"{name} surfing on a rainbow.","easy":false,"chaos":true},
  {"id":88,"category":"Crazy Adventures","text":"A dragon roasting marshmallows with a tiny flame.","easy":false,"chaos":true},
  {"id":89,"category":"Crazy Adventures","text":"A pirate sailing a bathtub full of bubbles.","easy":false,"chaos":true},
  {"id":90,"category":"Crazy Adventures","text":"A robot planting flowers inside its boots.","easy":false,"chaos":true},
  {"id":91,"category":"Crazy Adventures","text":"An astronaut walking a dog on Saturn.","easy":false,"chaos":true},
  {"id":92,"category":"Crazy Adventures","text":"A superhero carrying a house like a backpack.","easy":false,"chaos":true},
  {"id":93,"category":"Crazy Adventures","text":"A wizard riding a broom made of candy canes.","easy":false,"chaos":true},
  {"id":94,"category":"Crazy Adventures","text":"A castle balancing on a giant turtle.","easy":false,"chaos":true},
  {"id":95,"category":"Crazy Adventures","text":"{name} skiing down a mountain of ice cream.","easy":false,"chaos":true},
  {"id":96,"category":"Crazy Adventures","text":"A friendly alien shopping for pajamas.","easy":false,"chaos":true},
  {"id":97,"category":"Crazy Adventures","text":"A giant sandwich chasing a tiny chef.","easy":false,"chaos":true},
  {"id":98,"category":"Crazy Adventures","text":"A mermaid playing basketball underwater.","easy":false,"chaos":true},
  {"id":99,"category":"Crazy Adventures","text":"A robot making snow angels in a pile of flour.","easy":false,"chaos":true},
  {"id":100,"category":"Crazy Adventures","text":"{name} riding an elevator to the clouds.","easy":false,"chaos":true},
  {"id":101,"category":"Easy Mode for Kids","text":"A happy sun wearing sunglasses.","easy":true,"chaos":false},
  {"id":102,"category":"Easy Mode for Kids","text":"A cat sleeping on a pizza.","easy":true,"chaos":false},
  {"id":103,"category":"Easy Mode for Kids","text":"A dog driving a car.","easy":true,"chaos":false},
  {"id":104,"category":"Easy Mode for Kids","text":"A dancing banana.","easy":true,"chaos":false},
  {"id":105,"category":"Easy Mode for Kids","text":"A fish wearing a hat.","easy":true,"chaos":false},
  {"id":106,"category":"Easy Mode for Kids","text":"A snowman eating ice cream.","easy":true,"chaos":false},
  {"id":107,"category":"Easy Mode for Kids","text":"A smiling moon wearing a scarf.","easy":true,"chaos":false},
  {"id":108,"category":"Easy Mode for Kids","text":"A rabbit holding a balloon.","easy":true,"chaos":false},
  {"id":109,"category":"Easy Mode for Kids","text":"A bear eating a cookie.","easy":true,"chaos":false},
  {"id":110,"category":"Easy Mode for Kids","text":"A turtle wearing a crown.","easy":true,"chaos":false},
  {"id":111,"category":"Easy Mode for Kids","text":"A duck riding a bicycle.","easy":true,"chaos":false},
  {"id":112,"category":"Easy Mode for Kids","text":"A pig holding a flower.","easy":true,"chaos":false},
  {"id":113,"category":"Easy Mode for Kids","text":"A frog wearing boots.","easy":true,"chaos":false},
  {"id":114,"category":"Easy Mode for Kids","text":"A giraffe holding an umbrella.","easy":true,"chaos":false},
  {"id":115,"category":"Easy Mode for Kids","text":"A star wearing a bow.","easy":true,"chaos":false},
  {"id":116,"category":"Easy Mode for Kids","text":"A monkey eating a banana.","easy":true,"chaos":false},
  {"id":117,"category":"Easy Mode for Kids","text":"A sheep sleeping on a pillow.","easy":true,"chaos":false},
  {"id":118,"category":"Easy Mode for Kids","text":"A penguin holding a present.","easy":true,"chaos":false},
  {"id":119,"category":"Easy Mode for Kids","text":"An elephant wearing a party hat.","easy":true,"chaos":false},
  {"id":120,"category":"Easy Mode for Kids","text":"A puppy sitting in a cup.","easy":true,"chaos":false},
];

const FAMILIAR_NAMES = ['Teta', 'Santa', 'a cousin'];
const CLASSIC_THEMES = ['The Joes Family', 'Egyptian Family Life', 'Christmas Chaos'];
const renderName = (text, name) => text.replaceAll('{name}', () => name);

/** Three distinct choices per phone, including a full 50-player room. */
export function suggestions(mode = 'classic', names = [], count = 3) {
  const total = Number.isFinite(count) ? Math.min(150, Math.max(0, Math.floor(count))) : 3;
  if (!total) return [];
  const joined = [...new Set((Array.isArray(names) ? names : []).filter((name) => typeof name === 'string').map((name) => name.trim().replace(/\s+/g, ' ').slice(0, 32)).filter(Boolean))];
  const people = joined.length ? joined : FAMILIAR_NAMES;
  const person = () => people[Math.floor(Math.random() * people.length)];
  let candidates;
  if (mode === 'little') {
    const easy = WHISPERS_PROMPTS.filter((card) => card.easy);
    // Use every simple scene before adding familiar-name variations of those scenes.
    const extra = total > 72 ? ['an elf', 'a snowman', 'a reindeer', 'a penguin'] : [];
    const variants = [...new Set([...people, ...FAMILIAR_NAMES, ...extra])].flatMap((name) => easy.map(({ text }) => text.slice(0, -1) + ' at ' + name + '’s party.'));
    candidates = [...shuffle(easy.map(({ text }) => text)), ...shuffle(variants)];
  } else if (mode === 'chaos') {
    candidates = shuffle(WHISPERS_PROMPTS.filter((card) => card.chaos)).map(({ text }) => renderName(text, person()));
  } else {
    const featured = WHISPERS_PROMPTS.filter((card) => CLASSIC_THEMES.includes(card.category));
    const other = WHISPERS_PROMPTS.filter((card) => !CLASSIC_THEMES.includes(card.category));
    // Four themed starters for each other starter, with every theme represented over a large deal.
    const front = shuffle(featured), back = shuffle(other), mixed = [];
    while (front.length || back.length) {
      for (let i = 0; i < 4 && front.length; i++) mixed.push(front.pop());
      if (back.length) mixed.push(back.pop());
    }
    candidates = mixed.map(({ text }) => renderName(text, person()));
  }
  // Keep the original deal first. Larger rooms reuse the same curated scenes
  // with familiar people or a party setting; no harder scenes enter Little Joes.
  if (total > candidates.length && mode !== 'little') {
    const pool = mode === 'chaos' ? WHISPERS_PROMPTS.filter(card => card.chaos) : WHISPERS_PROMPTS;
    const familiar = [...new Set([...people, ...FAMILIAR_NAMES])];
    const named = pool.filter(card => card.text.includes('{name}')).flatMap(({ text }) => familiar.map(name => renderName(text, name)));
    candidates.push(...shuffle(named));
    if (new Set(candidates).size < total) candidates.push(...shuffle(pool.flatMap(({ text }) =>
      familiar.map(name => renderName(text, person()).slice(0, -1) + ' at ' + name + '’s party.'))));
  }
  return [...new Set(candidates)].filter(text => text.length <= 140).slice(0, total);
}
