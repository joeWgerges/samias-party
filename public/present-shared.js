import { html } from '/vendor/preact.js';
import { useSeconds } from '/shared.js';

export const REWARDS = {
  candy: { label: 'Candy cane', gain: '+50', icon: '🍬' },
  bear: { label: 'Teddy bear', gain: '+100', icon: '🧸' },
  star: { label: 'Golden star', gain: '+150', icon: '⭐' },
  diamond: { label: 'Christmas diamond', gain: '×2', icon: '💎' },
  coal: { label: 'Coal', gain: '0', icon: '🪨' },
};

export const REACTIONS = {
  laugh: { icon: '😂', label: 'Laugh' },
  shock: { icon: '😱', label: 'Shock' },
  go: { icon: '🤑', label: 'Keep going!' },
  stop: { icon: '🛑', label: 'Stop!' },
  hide: { icon: '🙈', label: 'Can’t watch!' },
};

export function PresentTimer({ s }) {
  const seconds = useSeconds(s.endsAt);
  const left = s.paused ? Math.ceil(s.remainingMs / 1000) : seconds;
  if (left == null) return null;
  return html`<span class=${`timer ${left <= 3 ? 'low' : ''}`} role="timer" aria-label=${`${left} seconds left${s.paused ? ', paused' : ''}`}>${left}</span>`;
}
