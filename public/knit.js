// Pixel charts drawn as knit stitches. Each character is one stitch.
const CHARTS = {
  // Original picture games use their own multicolour knit motifs.
  boat: ['.......r.......', '.......kww.....', '.......kwww....', '.......kwwww...', '.......kwwwww..', '.......k.......', '..s....k....s..', '.yyyyyyyyyyyyy.', '..bbbbbbbbbbb..', '...bbbbbbbbb...', 'iiii....iiii...', '....iiii....iii', 'iiii....iiii...'],
  factory: ['......w......', '.....rrw.....', '....rrrrw....', '...rrrrrrw...', '...wwwwwww...', '...sskssks...', '...sssssss...', '...wwswwww...', '....wwwww....', '..ggyyggggg..', '.kkkkkkkkkkk.', '.y.ky.ky.ky..', '..kk..kk..kk.'],
  hide: ['...y.....k...k.', '..ggg...kek.kek', '.ggggg..keekkek', '..ggg...eekkkee', '.ggggg..ewwkwwe', 'ggggggg.eiwkwie', '.ggggg..ewwwwwe', 'ggggggg..wwkww.', '..bbb....wwwww.', '..bbb.....rrr..', '..bbb.....ryr..'],
  mashup: ['....yyyyy....', '..yykkkkkyy..', '.yyk.....kyy.', 'yyk.......kyy', 'yk...gg...kky', 'yk...gg...kky', 'kk...g....kkk', 'rkk..g.gg.kgg', 'rrk.gg.gg.kgg', 'rrk.gg....kgg', 'rrk.......kgg', '.r.........g.'],
  snack: ['....yyyyy....', '..yyyyyyyy...', '.yyykkyyyy...', '.yyyykyyy....', 'yyyyyyyyyww..', 'yykyyyyyywww.', 'yyyyyykkyyyy.', '.yykkyyyyyyy.', '.yyyyyykkyy..', '..yyyyyyyy...', '.wwwwwwwwwww.', '..iiiiiiiii..'],
  echo: ['..y.......y..', '...y.....y...', '....y...y....', '.....y.y.....', '..wwwwwwwww..', '.wkkkkkkkkkw.', '..rrrrrrrrr..', '..ryrrrrryr..', '..ryyrrryyr..', '..rryryryrr..', '..rrryyyrrr..', '..rrrryrrrr..', '..wwwwwwwww..'],
  lonelyMitten: ['..rrr....ggg..', '.rrrrr..ggggg.', '.rrwrr..ggyyg.', '.rwwwr..ggygg.', '.rrwrrr.gggggg', '.rrrrrr.gggggg', '.rrrrrr.gggggg', '.rrrrr..ggggg.', '..rrr....ggg..', '.yyyyy..yyyyy.', '.yyyyy..yyyyy.'],
  hunt: ['..yy.....yy..', '.ywwy...ywwy.', 'ywwwwy.ywwwwy', '.rrrrr.ggggg.', '.rwrrr.ggygg.', '.rrkrr.ggkgg.', '.rrkrr.ggkgg.', '.............', '.....yyy.....', '.....ywy.....', '.....ywy.....', '...yyywy.....', '..ywwwyy.....', '...yyyy......'],
  whisper: ['.#########.', '###########', '##wwwwwww##', '###########', '##wwwwwww##', '###########', '.#########.', '...##...yyy', '..##...yyy.', '......yyy..', '.....k.....'],
  clues: ['..#####....', '.#wwwww#...', '#ww###ww#..', '#wwww#ww#..', '#www#www#..', '#wwwwwww#..', '.#ww#ww#...', '..#####y...', '.......yy..', '........yy.', '.........yy'],
  husky: ['.kk.....kk.', 'kwek...kewk', 'keekkkkkkek', '.eekkkkkee.', '.ewwkkkwwe.', 'eewikwkiwee', '.ewwwwwwwe.', '..wwwkwww..', '..wwwrwww..', '...rrrrr...', '....ryr....'],
  deer: ['.kk.....kk.', 'kwek...kewk', 'keekkkkkkek', '.eekkkkkee.', '.ewwkkkwwe.', 'eewikwkiwee', '.ewwwwwwwe.', '..wwwkwww..', '..wwwrwww..', '...rrrrr...', '....ryr....'],
  tree: ['.....y.....', '....###....', '...#####...', '....###....', '...#####...', '..#######..', '...#####...', '..#######..', '.#########.', '....bbb....', '....bbb....'],
  snowflake: ['.....#.....', '.#..###..#.', '..#..#..#..', '...#.#.#...', '.#..###..#.', '###########', '.#..###..#.', '...#.#.#...', '..#..#..#..', '.#..###..#.', '.....#.....'],
  gift: ['..yy...yy..', '..y.y.y.y..', '....yyy....', '#####y#####', '#####y#####', 'yyyyyyyyyyy', '.####y####.', '.####y####.', '.####y####.', '.####y####.'],
  star: ['.....#.....', '.....#.....', '....###....', '....###....', '###########', '.#########.', '..#######..', '...#####...', '..#######..', '..###.###..', '.##.....##.'],
  bell: ['.....y.....', '....###....', '...#####...', '...#####...', '..#######..', '..#######..', '..#######..', '.#########.', '###########', '.....y.....', '....yyy....'],
  mitten: ['...####....', '..######...', '..######...', '..######.#.', '..######.##', '..#########', '..########.', '..######...', '...........', '..yyyyyy...', '..yyyyyy...'],
  gingerbread: ['....###....', '...#####...', '...#####...', '....###....', '.####y####.', '###########', '....#y#....', '...#####...', '..##...##..', '.###...###.', '.##.....##.'],
  heart: ['..##...##..', '.####.####.', '###########', '###########', '###########', '.#########.', '..#######..', '...#####...', '....###....', '.....#.....'],
  snowman: ['....###....', '....###....', '..#######..', '...#w#w#...', '...##r##...', '....###....', '..yyyyyyy..', '.####w####.', '.#########.', '.####w####.', '..#######..'],
  tiles: ['###.yyy.ggg', '###.yyy.ggg', '###.yyy.ggg', '...........', 'ggg.###.yyy', 'ggg.###.yyy', 'ggg.###.yyy', '...........', 'ggg.ggg.ggg', 'ggg.ggg.ggg', 'ggg.ggg.ggg'],
  actor: ['##..###..##', '##.#####.##', '.#.#####.#.', '.##.###.##.', '..#######..', '...#####...', '...#####...', '...yyyyy...', '...#####...', '..##...##..', '.##.....##.'],
  pencil: ['........rr.', '.......rrrr', '......##rrr', '.....####r.', '....#####..', '...#####...', '..#####....', '.s####.....', '.sss#......', 'kss........', 'kk.........'],
  bible: ['.#########.', '.####y####.', '.####y####.', '.##yyyyy##.', '.####y####.', '.####y####.', '.####y####.', '.####y####.', '.#########.', '.wwwwwwwww.', '.#########.'],
  coal: ['...........', '....kkke...', '..kkkkekk..', '.kkekkkkkk.', '.kekkkkkek.', 'kkkkkkkekkk', 'kkkekkkkkkk', 'kkekkkekkkk', '.kkkkkekkk.', '..kkkkkkk..', '...........'],
  sliced: ['..........w', '.yy..yy..w.', '..yyyy..w..', '#####y.w.##', '#####.w.###', 'yyyy.w.yyyy', '###.w.y####', '##.w.#y####', '#.w.##y####', '.w.###y####', 'w..........'],
  flicked: ['.......###.', '......#####', '......#####', '......#####', '.....y.###.', '....y..y...', '...y..y....', '..y..y..y..', '.y..y..y...', 'y..y..y....', '..y..y.....'],
  bolt: ['......####.', '.....####..', '....####...', '...####....', '..########.', '.....####..', '....####...', '...####....', '..####.....', '..##.......', '..#........'],
  rope: ['.....krr...', '.....krrrr.', '.....krrrr.', '.....krr...', '.....k.....', '.....k.....', 'ybyybkybyyb', 'byybykbyyby', '.....k.....', '.....k.....'],
  santa: ['.......ww....', '.....rrww....', '....rrrrr....', '...rrrrrrr...', '..rrrrrrrrr..', '.wwwwwwwwwww.', '.wwwwwwwwwww.', '..sssssssss..', '..swkssswks..', '..swkssswks..', '..ssssrssss..', '.wwwwwwwwwww.', '.wwwwrrrwwww.', '..wwwwwwwww..', '...wwwwwww...', '....wwwww....'],
  runA: ['...........#..#.#.', '...........##.##..', '............###...', '............#k##..', '.#..........#####r', '..##############..', '..##yyyyyyy####...', '..##yyyyyyy###....', '..############....', '..##.##...##.##...', '.##...#..##...##..', '.#....#..#.....#..'],
  runB: ['...........#..#.#.', '...........##.##..', '............###...', '............#k##..', '.#..........#####r', '..##############..', '..##yyyyyyy####...', '..##yyyyyyy###....', '..############....', '...###.....###....', '....##.....##.....', '...##.......##....'],
  huskyA: ['..ww.......#.#....', '.w##......##.##...', '.##.......#####...', '..##......##iww...', '..###....###wwwk..', '..########rrwww...', '..########ry#.....', '..###wwwwww###....', '...##wwwwww##.....', '..##.##...##.##...', '.##...#..##...##..', '.w....w..w.....w..'],
  huskyB: ['.ww........#.#....', 'w##.......##.##...', '.##.......#####...', '..##......##iww...', '..###....###wwwk..', '..########rrwww...', '..########ry#.....', '..###wwwwww###....', '...##wwwwww##.....', '...###.....###....', '....##.....##.....', '...ww.......ww....'],
  dancerQueena: ['.....y.....', '....ryr....', '...kkkkk...', '..kkssskk..', '..ksksksk..', '..kkssskk..', '.#..###..#.', '.##.###.##.', '..#######..', '...#####...', '..#######..', '...k...k...', '..kk...kk..'],
  dancerGracie: ['.....r.....', '....yry....', '...bbbbb...', '.rbsssssbr.', '.b.sksks.b.', '...sssss...', '#...###...#', '##.#####.##', '...#####...', '..#######..', '..#######..', '...k...k...', '..kk...kk..'],
  dancerValia: ['....y.y....', '...yyyyy...', '..bbbbbbb..', '..bbsssbb..', '..bsksksb..', '..bbsssbb..', '#...###...#', '.##.###.##.', '...#####...', '..#######..', '..#######..', '...k...k...', '..kk...kk..'],
  dancerJoe: ['.....y.....', '....iyr....', '...kkkkk...', '...sssss...', '...sksks...', '...sssss...', '.#..###....', '.##.####.#.', '...#####...', '...##y##...', '...kk.kk...', '..kk...kk..', '..kk...kk..'],
  dancerWaseem: ['.....r.....', '....yry....', '...kkkkk...', '...sssss...', '..skkskks..', '...sssss...', '#...###...#', '##.#####.##', '...#####...', '...##w##...', '...kk.kk...', '..kk...kk..', '..kk...kk..'],
  dancerCarol: ['....y.y....', '....ryr....', '..kkkkkkk..', '..kkssskk..', '..ksksksk..', '..kkssskk..', '.#..###..#.', '.##.####.#.', '...#####...', '..#######..', '..#######..', '...k...k...', '..kk...kk..'],
  dancerAndrew: ['.....y.....', '....iyr....', '..b.bbb.b..', '...sssss...', '...sksks...', '...sssss...', '....###..#.', '.#.####.##.', '...#####...', '...#yyy#...', '...kk.kk...', '..kk...kk..', '..kk...kk..'],
  dancerFady: ['.....w.....', '....ryr....', '...bbbbb...', '...sssss...', '...sksks...', '...sssss...', '.#..###..#.', '.##.###.##.', '...#####...', '...#www#...', '...kk.kk...', '..kk...kk..', '..kk...kk..'],
  dancerSamer: ['.....y.....', '....ryr....', '...kkkkk...', '...sssss...', '...sksks...', '...sssss...', '#...###..#.', '##.#####.##', '...#####...', '...##y##...', '...kk.kk...', '..kk...kk..', '..kk...kk..'],
  dancerAndrea: ['....y.y....', '...yryry...', '..bbbbbbb..', '..bbsssbb..', '..bsksksb..', '..bbsssbb..', '#...###...#', '.##.###.##.', '..#######..', '..###w###..', '.#########.', '...k...k...', '..kk...kk..'],
  dancerSierrah: ['.....y.....', '....iyr....', '...kkkkk...', '..kkssskk..', '..ksksksk..', '..kkssskk..', '#...###...#', '.##.###.##.', '...#####...', '..#######..', '..##w#w##..', '...k...k...', '..kk...kk..'],
  dancerSalome: ['....r.r....', '....ryr....', '...bbbbb...', '..bbsssbb..', '..bsksksb..', '..bbsssbb..', '.#..###..#.', '.##.####.#.', '...#####...', '..#######..', '..##y#y##..', '...k...k...', '..kk...kk..'],
  dancerSabine: ['.....y.....', '....rir....', '...kkkkk...', '.rkssssskr.', '.k.sksks.k.', '...sssss...', '#...###...#', '##.#####.##', '...#####...', '..#######..', '..#######..', '...k...k...', '..kk...kk..'],
  dancerSteffi: ['....ryr....', '....bbb....', '...sssss...', '..sskskss..', '..sssisss..', '...wwwww...', '.#..###..#.', '..#######..', '..#######..', '..##...##..', '..ww...ww..'],
  partyPopper: ['...y...r...', '.i...w...y.', '....r..i...', '..y..w.....', '....###....', '...#y#y#...', '..####y##..', '..##y###...', '.#y####....', '.####......', '.##........'],
  discoBall: ['.....w.....', '...wiyiw...', '..iw#w#wi..', '.w#iwywi#w.', '.iwyw#wywi.', '.w#w#y#w#w.', '.iwyw#wywi.', '.w#iwywi#w.', '..iw#w#wi..', '...wiyiw...', '.....w.....'],
  firework: ['.....y.....', '.r...y...i.', '..r..w..i..', '...y.w.y...', '....wyw....', 'ywwyyrywwiy', '....wyw....', '...y.w.y...', '..i..w..r..', '.i...y...r.', '.....y.....'],
};
const YARN = { r: '#D8263C', w: '#FFF8EA', y: '#E8B23A', s: '#F0BE96', k: '#2A1518', b: '#7A4A25', g: '#1E4B3B', e: '#6E6672', i: '#5EC8F2' };

function shade(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v + amount))));
  return `rgb(${c.join(',')})`;
}

// One stitch is a V: two slanted strands that tuck into the row above.
function stitch(ctx, x, y, s, color) {
  const leg = (dir, fill) => {
    const mid = x + s / 2;
    const out = mid + dir * s * 0.49;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(mid, y + s * 0.42);
    ctx.lineTo(mid, y + s * 1.12);
    ctx.quadraticCurveTo(out, y + s * 0.86, out, y + s * 0.5);
    ctx.lineTo(out, y - s * 0.08);
    ctx.quadraticCurveTo(out - dir * s * 0.1, y + s * 0.22, mid, y + s * 0.42);
    ctx.fill();
  };
  leg(-1, shade(color, 10));
  leg(1, shade(color, -14));
}

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.round(w);
  c.height = Math.round(h);
  return [c, c.getContext('2d')];
}

/** A chart as a canvas, with '#' stitches in the given color and stitches s pixels wide. */
export function knitCanvas(name, color = '#8E1F2F', s = 14) {
  const rows = CHARTS[name] ?? CHARTS.star;
  const [c, ctx] = canvas(rows[0].length * s, (rows.length + 0.3) * s);
  rows.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== '.') stitch(ctx, x * s, (y + 0.1) * s, s, ch === '#' ? color : YARN[ch]); }));
  return c;
}

const cache = new Map();
/** The same chart as an image URL. */
export function knit(name, color = '#8E1F2F', s = 14) {
  const key = `${name}${color}${s}`;
  if (!cache.has(key)) cache.set(key, knitCanvas(name, color, s).toDataURL());
  return cache.get(key);
}

/** A tile of plain knitting, for filling large areas. */
export function knitField(color, s) {
  const [c, ctx] = canvas(s * 4, s * 4);
  ctx.fillStyle = shade(color, -8);
  ctx.fillRect(0, 0, c.width, c.height);
  for (let y = -1; y < 5; y++) for (let x = 0; x < 4; x++) stitch(ctx, x * s, y * s, s, shadeHex(color, 4));
  return c;
}

/** Paint the sweater: plain knit for the page, a Fair Isle band for the edges. */
export function dressPage(wool = '#8E1F2F') {
  const s = 12 * 2;
  const [plain, p] = canvas(s * 4, s * 4);
  p.fillStyle = shade(wool, -12);
  p.fillRect(0, 0, plain.width, plain.height);
  for (let y = -1; y < 5; y++) for (let x = 0; x < 4; x++) stitch(p, x * s, y * s, s, shadeHex(wool, -2));
  const band = [
    'wwwwwwwwwwwwwwwwwwwwwwww',
    'g.g.g.g.g.g.g.g.g.g.g.g.',
    'wwwwwwwwwwwwwwwwwwwwwwww',
    'gggggggggggggggggggggggg',
    'gggggwggggggggggggyggggg',
    'gwgggwgggwgggggggwwwgggg',
    'ggwggwggwgggggggwwwwwggg',
    'gggwgwgwggggggggggwggggg',
    'gwwwwwwwwwgggggggwwwgggg',
    'gggwgwgwgggggggwwwwwwwgg',
    'ggwggwggwggggggggwwwgggg',
    'gwgggwgggwgggggwwwwwwwgg',
    'gggggwggggggggggggwggggg',
    'gggggggggggggggggggggggg',
    'yyyyyyyyyyyyyyyyyyyyyyyy',
    'w.w.w.w.w.w.w.w.w.w.w.w.',
  ];
  const [b, c] = canvas(band[0].length * s, band.length * s);
  c.fillStyle = shade(wool, -12);
  c.fillRect(0, 0, b.width, b.height);
  band.forEach((row, y) => [...row].forEach((ch, x) => stitch(c, x * s, y * s, s, ch === '.' ? wool : YARN[ch])));
  const root = document.documentElement.style;
  root.setProperty('--knit', `url(${plain.toDataURL()})`);
  root.setProperty('--band', `url(${b.toDataURL()})`);
  root.setProperty('--band-ratio', String(band[0].length / band.length));
}
function shadeHex(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, v + amount)));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}
