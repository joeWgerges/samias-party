import { html, useEffect, useRef, useState } from '/vendor/preact.js';
import { knitCanvas, knitField } from '/knit.js';
import { PAPER, SHEET, inkStroke } from '/ink.js';
import { apiUrl, normalizeRoom, BRAND_TITLE } from '/shared.js';
import { ui } from '/i18n-core.js';
const nameOf = (players, id) => players.find((p) => p.id === id)?.name ?? 'A family member';
const cache = new Map();
export function whisperArtUrl(art, room, extension = 'svg') {
  const code = normalizeRoom(room);
  if (code.length !== 4 || !art) return '';
  return apiUrl(`/art/${code}/${encodeURIComponent(art)}.${extension}`);
}
async function strokesFor(art, room) {
  const url = whisperArtUrl(art, room, 'json');
  if (!url) throw new Error('Open your party room to load this drawing.');
  const key = `${normalizeRoom(room)}:${art}`;
  if (!cache.has(key)) {
    cache.set(key, fetch(url).then(async r => {
      if (!r.ok) throw new Error('Drawing unavailable');
      const data = await r.json(); if (!Array.isArray(data)) throw new Error('Drawing unavailable'); return data;
    }).catch(error => { cache.delete(key); throw error; }));
    if (cache.size > 144) cache.delete(cache.keys().next().value);
  }
  return cache.get(key);
}
export function AnimatedDrawing({ art, room, duration = 3000, still = false }) {
  const canvas = useRef(); const [failed, setFailed] = useState(false);
  useEffect(() => {
    let stopped = false, frame; setFailed(false);
    if (!art || still) return;
    const context = canvas.current.getContext('2d');
    context.fillStyle = PAPER; context.fillRect(0, 0, SHEET, SHEET);
    strokesFor(art, room).then(strokes => {
      if (stopped) return;
      const total = strokes.reduce((sum,s) => sum + s.p.length / 2, 0);
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const started = performance.now();
      const paint = now => {
        if (stopped) return;
        context.fillStyle = PAPER; context.fillRect(0, 0, SHEET, SHEET);
        let left = reduced ? total : Math.ceil(total * Math.min(1, (now-started)/duration));
        for (const stroke of strokes) {
          if (left <= 0) break;
          const count = Math.min(stroke.p.length/2, left);
          inkStroke(context, {...stroke, p:stroke.p.slice(0,count*2)}); left -= count;
        }
        if (!reduced && now-started < duration) frame=requestAnimationFrame(paint);
      };
      frame=requestAnimationFrame(paint);
    }).catch(() => { if (!stopped) setFailed(true); });
    return () => { stopped=true; cancelAnimationFrame(frame); };
  }, [art,room,duration,still]);
  const u = ui();
  return !art ? html`<div class="whispers-empty-art">${u ? u.whispersNoDrawingTurn : 'No drawing this turn'}</div>` : still || failed
    ? html`<img class="whispers-art" src=${whisperArtUrl(art, room)} alt="The family’s drawing" />`
    : html`<canvas class="whispers-art whispers-replay" ref=${canvas} width=${SHEET} height=${SHEET} role="img" aria-label="Drawing replay, revealed stroke by stroke" />`;
}
function wrap(ctx,text,max) {
  const lines=[]; let line='';
  for (const word of String(text).split(/\s+/)) {
    if (ctx.measureText(line ? line+' '+word:word).width<=max) line=line?line+' '+word:word;
    else { if(line)lines.push(line); line=''; for(const char of word) {if(ctx.measureText(line+char).width>max&&line){lines.push(line);line='';} line+=char;} }
  }
  if(line)lines.push(line); return lines;
}
// Keep each drawing beside the guess it inspired. Size the cards from the
// wrapped text before allocating the canvas so long family stories still fit.
export async function downloadMemory({ story, players = [], date, room }) {
  const steps = story?.steps;
  if (![3, 5].includes(steps?.length)) throw new Error('Wait until the whole story has been revealed.');
  const stamp = new Date(typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date + 'T12:00:00' : date ?? Date.now());
  const dateText = stamp.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const width = 1500, margin = 60, content = width - 2 * margin;
  const cream = '#F9EED9', berry = '#8D2034', gold = '#F1C364', pine = '#153D34';
  const body = '700 44px Body,sans-serif';
  const caption = '700 29px Body,sans-serif';
  await document.fonts?.ready;
  ctx.font = body;
  const opening = wrap(ctx, steps[0].text, content - 120);
  const openingHeight = 132 + opening.length * 55;
  const pairs = await Promise.all(steps.filter((step) => step.type === 'draw').map(async (step, i) => {
    const guess = steps[2 * i + 2];
    const lines = wrap(ctx, guess.text, 660);
    const strokes = step.art ? await strokesFor(step.art, room) : [];
    return { step, guess, lines, strokes, height: Math.max(656, 185 + lines.length * 55) };
  }));
  canvas.width = width;
  canvas.height = 236 + openingHeight + pairs.reduce((sum, pair) => sum + pair.height + 28, 0) + 124;
  ctx.fillStyle = ctx.createPattern(knitField(pine, 10), 'repeat');
  ctx.fillRect(0, 0, width, canvas.height);

  function text(value, x, y, font, color, align = 'left') {
    ctx.font = font; ctx.textAlign = align; ctx.fillStyle = color;
    ctx.fillText(value, x, y);
  }
  function card(y, height, color, thread) {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.roundRect(margin, y, content, height, 28); ctx.fill();
    ctx.strokeStyle = thread; ctx.lineWidth = 3; ctx.setLineDash([10, 9]);
    ctx.beginPath(); ctx.roundRect(margin + 12, y + 12, content - 24, height - 24, 20); ctx.stroke();
    ctx.setLineDash([]);
  }
  const motif = (name, x, y, size) => ctx.drawImage(knitCanvas(name, gold), x, y, size, size);
  motif('tree', 78, 54, 124);
  motif('gift', width - 197, 64, 110);
  text('Christmas Whispers', width/2, 120, '76px Display,sans-serif', cream, 'center');
  text(`${BRAND_TITLE}   •   ${dateText}`, width/2, 179, '600 34px Body,sans-serif', gold, 'center');

  let y = 236;
  card(y, openingHeight, berry, '#CC8B7C');
  text(`01    ${nameOf(players, story.owner)} started with`, width/2, y + 62, caption, gold, 'center');
  opening.forEach((line, i) => text(line, width/2, y + 127 + i * 55, body, cream, 'center'));
  y += openingHeight;
  for (const [i, pair] of pairs.entries()) {
    const { step, guess, strokes, lines, height } = pair;
    y += 28;
    card(y, height, cream, '#CDB084');
    const sheetTop = y + (height - 516) / 2 + 22;
    text(`0${i * 2 + 2}    ${nameOf(players, step.player)} drew`, margin + 55, sheetTop - 30, caption, berry);
    ctx.save();
    ctx.translate(margin + 55, sheetTop);
    ctx.scale(516 / SHEET, 516 / SHEET);
    ctx.beginPath(); ctx.roundRect(0, 0, SHEET, SHEET, 18); ctx.clip();
    ctx.fillStyle = PAPER; ctx.fillRect(0, 0, SHEET, SHEET);
    for (const stroke of strokes) inkStroke(ctx, stroke);
    if (!strokes.length) text('No drawing this turn', SHEET/2, SHEET/2, body, pine, 'center');
    ctx.restore();
    const guessTop = y + (height - lines.length * 55)/2 - 11;
    text('➜', margin + 610, y + height/2 + 14, 'bold 45px sans-serif', berry, 'center');
    text(`0${i * 2 + 3}    ${nameOf(players, guess.player)} guessed`, margin + 667, guessTop, caption, berry);
    lines.forEach((line, n) => text(line, margin + 667, guessTop + 67 + n * 55, body, pine));
    y += height;
  }
  for (let i = 0; i < 15; i++) motif(i % 2 ? 'snowflake' : 'star', margin + 10 + 93 * i, y + 33, 55);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('Could not save this image. Please try again.');
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeName = nameOf(players, story.owner).replace(/[^a-z0-9 -]/gi, '').trim() || 'family';
  link.href = url;
  link.download = `christmas-whispers-${safeName}-${stamp.getFullYear()}.png`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  return blob;
}
export function MemoryButton({story,players,date,room}) {
  const u = ui();
  const [status,setStatus]=useState(''),[busy,setBusy]=useState(false);
  const save=async()=>{setBusy(true);setStatus('');try{await downloadMemory({story,players,date,room});setStatus(u ? u.whispersMemoryReady : 'Your family memory is ready.');}catch(error){setStatus(error.message);}finally{setBusy(false);}};
  return html`<div class="whispers-memory"><button class="secondary" disabled=${busy} onClick=${save}>${busy?(u ? u.whispersMakingMemory : 'Making your memory…'):(u ? u.whispersSaveStory : 'Save this story')}</button><small role="status">${status}</small></div>`;
}
