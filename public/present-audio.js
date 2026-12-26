import { useEffect } from '/vendor/preact.js';
import { byId, serverNow } from '/shared.js';
import { sfx, drum, speak, hush } from '/sound.js';
import { REWARDS } from '/present-shared.js';

// Wait for the public decision reveal before mentioning a player's choice.
function narration(view) {
  const s = view.scene;
  const name = byId(view);
  if (s.phase === 'results') {
    const leaders = s.ranking.filter((r) => r.points === s.ranking[0].points && r.points > 0);
    if (!leaders.length) return 'Coal for everyone! Time for a rematch?';
    if (leaders.length > 1) return `A tie at the top! ${leaders[0].points} points each!`;
    return `${name(leaders[0].id).name} wins One More Present with ${leaders[0].points} points!`;
  }
  if (s.phase === 'choose') {
    if (!s.opened.length) return `Round ${s.round}. You have a hundred points. Keep them, or open one more present?`;
    return s.remaining === 2 ? 'Two presents. One lump of coal. Who’s feeling lucky?' : `One in ${s.remaining} hides coal. Keep or risk?`;
  }
  if (s.phase === 'countdown') {
    const turn = s.round - 1 + s.opened.length;
    if (!s.riskers.length) return;
    if (s.keepers.length && turn % 2) return `${name(s.keepers[turn % s.keepers.length]).name} is playing it safe!`;
    const player = name(s.riskers[turn % s.riskers.length]).name;
    return [`${player} wants one more present!`, `${player}, are you sure?`, `${player} is feeling lucky!`][turn % 3];
  }
  if (s.phase === 'reveal') {
    const gift = s.opened.at(-1);
    if (gift === 'coal') return 'Oh no! A lump of coal!';
    if (gift === 'diamond') return `Christmas diamond! Double points! You have ${s.amount}!`;
    return `${REWARDS[gift].label}! ${s.amount} points!`;
  }
  if (s.phase === 'roundEnd' && !s.riskers.length) return 'Everyone played it safe!';
}

export function PresentAudio({ view, sound }) {
  const s = view.scene;
  useEffect(() => {
    if (!sound || s.paused) return;
    const words = narration(view);
    if (words) speak(words);
    let beat;
    if (s.phase === 'countdown') {
      // Accelerate the roll into the reveal. Never queue hits beyond this scene.
      let n = 0;
      const roll = () => {
        const left = s.endsAt - serverNow();
        if (left <= 0) return;
        drum(0, n++ % 4 === 0);
        beat = setTimeout(roll, 55 + left / 22);
      };
      roll();
    } else if (s.phase === 'reveal') {
      const reward = s.opened.at(-1);
      if (reward === 'coal') { sfx.coal(); sfx.sting(); }
      else if (reward === 'diamond') sfx.reveal();
      else sfx.ding(2);
    } else if (s.phase === 'results') sfx.reveal();
    return () => { clearTimeout(beat); hush(); };
  }, [sound, view.sceneId]);
  return null;
}
