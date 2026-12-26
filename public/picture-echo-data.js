export const ECHO_NOTES = Object.freeze([
  Object.freeze({ id: 'clap', icon: '👏', label: 'Clap' }),
  Object.freeze({ id: 'drum', icon: '🥁', label: 'Drum' }),
  Object.freeze({ id: 'bell', icon: '🔔', label: 'Bell' }),
]);

export const ECHO_LEAD_MS = 700;
export const ECHO_GAP_MS = 1100;
export const ECHO_TAIL_MS = 800;
export const echoListenMs = (length, tempoMs) => ECHO_LEAD_MS + length * tempoMs * 2 + ECHO_GAP_MS + ECHO_TAIL_MS;

/** Both displays use the same server clock, including after a pause. */
export function echoFrame(length, tempoMs, elapsedMs) {
  const first = elapsedMs - ECHO_LEAD_MS;
  const passLength = length * tempoMs;
  if (first < 0) return { active: -1, beat: -1, pass: 0 };
  const pass = first < passLength ? 0 : 1;
  const within = pass === 0 ? first : first - passLength - ECHO_GAP_MS;
  if (within < 0 || within >= passLength) return { active: -1, beat: -1, pass };
  const beat = Math.floor(within / tempoMs);
  return { active: within % tempoMs < tempoMs * .68 ? beat : -1, beat, pass };
}
