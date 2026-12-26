// Short, original effects for the picture games. The animal calls use moving
// formants and noise, and the instruments use independent physical envelopes.
// A cue is at most 780 ms. Calling playCue does not replace an earlier cue, so
// clients can schedule a complete Echo sequence against the audio clock.
const NAMES = new Set(['bird', 'bee', 'dog', 'cat', 'cow', 'bell', 'drum', 'piano', 'horn', 'clap']);
const MAX_DURATION = 0.78;
const MAX_QUEUED = 32;
const MAX_DELAY = 30;
let context;
let output;
let noiseBuffer;
const active = new Set();

export function cuesReady() {
  return context?.state === 'running';
}

// Call directly from a click/touch handler. Constructing the context, resuming
// it and starting the silent source happen before awaiting anything, including
// on iOS browsers that require all three inside the activation gesture.
export async function unlockCues() {
  try {
    const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!Audio) return false;
    if (!context || context.state === 'closed') {
      stopCues();
      context = new Audio();
      output = context.createGain();
      output.gain.value = 0.62;
      output.connect(context.destination);
      noiseBuffer = undefined;
    }
    if (context.state === 'running') return true;
    const current = context;
    const resume = current.resume();
    const silent = current.createBufferSource();
    silent.buffer = current.createBuffer(1, 1, current.sampleRate);
    silent.connect(output);
    silent.onended = () => { try { silent.disconnect(); } catch { /* already disconnected */ } };
    silent.start();
    let timer;
    try {
      await Promise.race([
        Promise.resolve(resume),
        new Promise(resolve => { timer = setTimeout(resolve, 1500); }),
      ]);
    } finally { clearTimeout(timer); }
    return context === current && current.state === 'running';
  } catch { return false; }
}

export function stopCues() {
  for (const cue of active) cue.stop();
  active.clear();
}

function whiteNoise() {
  if (noiseBuffer) return noiseBuffer;
  noiseBuffer = context.createBuffer(1, Math.ceil(context.sampleRate * MAX_DURATION), context.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  // Fixed local noise gives a familiar sound on every home’s TV.
  let seed = 0x594f4f;
  for (let i = 0; i < data.length; i++) {
    seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5;
    data[i] = (seed >>> 0) / 0x80000000 - 1;
  }
  return noiseBuffer;
}

function makeCue(at) {
  const ctx = context;
  const bus = ctx.createGain();
  bus.connect(output);
  const nodes = [bus];
  const sources = [];
  let pending = 0;
  let stopped = false;
  const clean = () => {
    active.delete(cue);
    for (const node of nodes) { try { node.disconnect(); } catch { /* already disconnected */ } }
  };
  const cue = {
    stop() {
      if (stopped) return;
      stopped = true;
      for (const source of sources) { try { source.stop(); } catch { /* already ended */ } }
      clean();
    },
    oscillator(hz, offset, duration, level, { type = 'sine', attack = 0.009, endHz, sustain = 0, filter, frequency, vibrato } = {}) {
      const source = ctx.createOscillator();
      source.type = type;
      const start = at + offset;
      source.frequency.setValueAtTime(hz, start);
      if (frequency) {
        for (const [t, value] of frequency) source.frequency.linearRampToValueAtTime(value, start + t);
      } else if (endHz) source.frequency.exponentialRampToValueAtTime(endHz, start + duration);
      if (vibrato) {
        const wobble = ctx.createOscillator();
        const depth = ctx.createGain();
        wobble.frequency.value = vibrato[0];
        depth.gain.value = vibrato[1];
        wobble.connect(depth).connect(source.frequency);
        register(wobble, start, duration);
        nodes.push(depth);
      }
      voice(source, offset, duration, level, attack, sustain, filter);
      return source;
    },
    noise(offset, duration, level, hz, q = 0.7, type = 'bandpass') {
      const source = ctx.createBufferSource();
      source.buffer = whiteNoise();
      voice(source, offset, duration, level, 0.003, 0, { type, hz, q });
    },
  };
  function register(source, start, duration) {
    sources.push(source);
    nodes.push(source);
    pending++;
    source.onended = () => { if (--pending === 0) clean(); };
    source.start(start);
    source.stop(start + duration);
  }
  function voice(source, offset, duration, level, attack, sustain, filter) {
    const start = at + offset;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, start);
    env.gain.linearRampToValueAtTime(level, start + Math.min(attack, duration * 0.25));
    if (sustain) env.gain.setValueAtTime(level * sustain, start + duration * 0.6);
    env.gain.exponentialRampToValueAtTime(0.00001, start + duration - 0.002);
    env.gain.linearRampToValueAtTime(0, start + duration);
    if (filter) {
      const band = ctx.createBiquadFilter();
      band.type = filter.type || 'bandpass';
      band.frequency.setValueAtTime(filter.hz, start);
      band.Q.value = filter.q ?? 1;
      if (filter.endHz) band.frequency.exponentialRampToValueAtTime(filter.endHz, start + duration);
      source.connect(band).connect(env);
      nodes.push(band);
    } else source.connect(env);
    env.connect(bus);
    nodes.push(env);
    register(source, start, duration);
  }
  active.add(cue);
  return cue;
}

export function playCue(name, delaySeconds = 0) {
  if (!NAMES.has(name) || !cuesReady() || !Number.isFinite(delaySeconds) || delaySeconds < 0 || delaySeconds > MAX_DELAY || active.size >= MAX_QUEUED) return false;
  let cue;
  try {
    const at = context.currentTime + 0.015 + delaySeconds;
    cue = makeCue(at);
    const tone = (...args) => cue.oscillator(...args);
    const noise = (...args) => cue.noise(...args);
    switch (name) {
      case 'bird':
        // Three irregular, upward whistled chirps.
        for (const [offset, hz] of [[0, 2050], [0.20, 2500], [0.43, 2200]]) {
          tone(hz, offset, 0.14, 0.14, { endHz: hz * 1.47, attack: 0.018, sustain: 0.35, vibrato: [35, 40] });
          tone(hz * 2, offset, 0.11, 0.018, { endHz: hz * 2.94 });
        }
        break;
      case 'bee':
        // A continuous fluttering buzz with a small approach-and-away sweep.
        tone(180, 0, 0.74, 0.14, { type: 'sawtooth', attack: 0.08, sustain: 0.85, filter: { type: 'lowpass', hz: 1350, endHz: 750, q: 0.6 }, frequency: [[0.21, 222], [0.46, 205], [0.73, 165]], vibrato: [32, 7] });
        tone(184, 0.02, 0.70, 0.052, { type: 'sawtooth', attack: 0.08, sustain: 0.75, filter: { type: 'lowpass', hz: 1050, q: 0.5 }, endHz: 160 });
        break;
      case 'dog':
        // Two short voiced barks, each with a breathy leading consonant.
        for (const offset of [0, 0.34]) {
          tone(190, offset, 0.24, 0.34, { type: 'sawtooth', endHz: 84, sustain: 0.38, filter: { hz: 620, endHz: 310, q: 0.85 } });
          tone(210, offset, 0.19, 0.13, { type: 'square', endHz: 100, sustain: 0.3, filter: { hz: 1500, endHz: 750, q: 1.4 } });
          noise(offset, 0.065, 0.14, 1700);
        }
        break;
      case 'cat': {
        // A voiced m-ee-ow with the pitch and vowel moving down together.
        const frequency = [[0.08, 620], [0.23, 720], [0.43, 490], [0.72, 300]];
        tone(470, 0, 0.75, 0.36, { type: 'sawtooth', attack: 0.055, sustain: 0.65, frequency, filter: { hz: 1750, endHz: 650, q: 1.5 }, vibrato: [17, 7] });
        tone(470, 0, 0.75, 0.16, { type: 'triangle', attack: 0.065, sustain: 0.5, frequency });
        break;
      }
      case 'cow': {
        // A deep, nasal m-oo with two moving vowel resonances.
        const frequency = [[0.10, 112], [0.26, 132], [0.52, 105], [0.74, 88]];
        tone(90, 0, 0.77, 0.42, { type: 'sawtooth', attack: 0.11, sustain: 0.7, frequency, filter: { hz: 540, endHz: 320, q: 1.6 }, vibrato: [7, 2] });
        tone(90, 0, 0.76, 0.22, { type: 'sawtooth', attack: 0.12, sustain: 0.62, frequency, filter: { hz: 1000, endHz: 680, q: 2.1 } });
        tone(90, 0, 0.76, 0.14, { type: 'sine', attack: 0.10, sustain: 0.8, frequency });
        break;
      }
      case 'bell':
        // Inharmonic partials produce a metallic ring rather than a tune.
        for (const [ratio, level, length] of [[1, 0.20, 0.77], [2.76, 0.075, 0.60], [4.1, 0.035, 0.40], [5.43, 0.014, 0.24]]) tone(920 * ratio, 0, length, level);
        noise(0, 0.025, 0.025, 4200);
        break;
      case 'drum':
        for (const [offset, level] of [[0, 0.36], [0.30, 0.28]]) {
          tone(170, offset, 0.28, level, { endHz: 44, attack: 0.004 });
          tone(85, offset, 0.22, level * 0.28, { type: 'triangle', endHz: 40 });
          noise(offset, 0.10, 0.14, 1050, 0.6, 'lowpass');
        }
        break;
      case 'piano':
        // A single struck key with rapidly falling upper harmonics.
        for (const [ratio, level, length] of [[1, 0.20, 0.77], [2, 0.095, 0.56], [3.003, 0.052, 0.39], [4.008, 0.026, 0.25], [5.015, 0.012, 0.16]]) tone(523.25 * ratio, 0, length, level, { attack: 0.004 });
        noise(0, 0.018, 0.035, 2400);
        break;
      case 'horn':
        // Two steady brass toots with a breathy lip attack.
        for (const offset of [0, 0.36]) {
          for (const [harmonic, level] of [[1, 0.14], [2, 0.075], [3, 0.06], [4, 0.035], [5, 0.018]]) tone(392 * harmonic, offset, 0.30, level, { attack: 0.034, sustain: 0.7, vibrato: [5, 1.3] });
          noise(offset, 0.045, 0.025, 1300);
        }
        break;
      case 'clap':
        // Closely spaced broadband impacts make one cupped hand clap.
        for (const [offset, level] of [[0, 0.40], [0.017, 0.30], [0.039, 0.25]]) noise(offset, 0.14, level, 1800, 0.6);
        noise(0.025, 0.20, 0.13, 650, 0.8);
        break;
    }
    return true;
  } catch {
    cue?.stop();
    return false;
  }
}
