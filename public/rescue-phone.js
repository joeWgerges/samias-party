import { html, useLayoutEffect } from '/vendor/preact.js';
import { byId, useSeconds } from '/shared.js';
import { RESCUE_MISSIONS, rescueValue } from '/rescue-shared.js';

export function RescuePhone({ view, send }) {
  const s = view.scene, mine = s.mine;
  useLayoutEffect(() => window.scrollTo(0, 0), [s.phase, s.round]);
  const who = byId(view), seconds = useSeconds(s.endsAt), taskLeft = useSeconds(mine?.task?.expiresAt);
  const frozen = s.paused ? Math.ceil(s.remainingMs / 1000) : seconds;
  const update = (c, value) => send({ t: 'rescueSet', sceneId: view.sceneId, control: c.id, revision: c.revision, value });
  if (s.phase === 'results') {
    const row = s.ranking.find(r => r.id === view.me.id);
    return html`<main class="screen rescue-phone rescue-finale"><span class="rescue-emoji">${s.win ? '🎅' : '🛷'}</span><p class="kicker">Save Santa!</p><h1>${s.win ? 'You saved Christmas!' : 'Time for a new plan'}</h1><p>${s.win ? 'The whole family brought Santa home.' : 'The sleigh needs another rescue. Try again together!'}</p>${row && html`<section class="patch"><strong>+${row.points} points</strong><p>${row.repairs} successful ${row.repairs === 1 ? 'repair' : 'repairs'}</p></section>`}<p>${s.missions.length} of 3 missions complete</p></main>`;
  }
  if (s.phase === 'missionEnd') return html`<main class="screen rescue-phone rescue-finale"><span class="rescue-emoji">✨</span><p class="kicker">Mission ${s.round} complete</p><h1>${RESCUE_MISSIONS[s.round - 1]} repaired!</h1><p>The whole family takes +100 points.</p><section class="patch"><strong>${s.health}% sleigh health</strong><p>${s.round === 3 ? 'All three missions complete. See the final rescue score!' : 'Catch your breath. The admin starts the next mission.'}</p></section></main>`;
  const task = mine?.task;
  return html`<main class="screen rescue-phone rescue-active">
    <header><div><p class="kicker">Save Santa! · ${s.round} of 3</p><h1>${RESCUE_MISSIONS[s.round - 1]}</h1></div><span class="timer" aria-label="Mission time">${frozen ?? 60}</span></header>
    <div class="rescue-meter"><span>🛷 ${s.health}% health</span><span>${s.completed} / ${s.goal} repairs</span></div>
    ${s.paused && html`<p class="rescue-pause" role="status">${s.autoPaused ? 'Waiting for a teammate to reconnect.' : 'Mission paused. Take a breath!'}</p>`}
    ${!mine ? html`<section class="patch rescue-call"><h2>Cheer the family on!</h2><p>${s.round < 3 ? 'You can join at the next mission.' : 'Join us on the next rescue!'}</p></section>` : html`

      <section class="patch rescue-call" aria-live="polite"><p class="rescue-call-label">${task ? '📣 Tell your teammate · ' + mine.pod : '✓ Squad mission complete'}</p>
        ${task ? html`<h2>${who(task.target).name},</h2><p class="rescue-command">Set <strong>${task.control}</strong> to <b>${rescueValue(task.kind, task.value)}</b>!</p><p class="rescue-task-time">${s.paused ? 'Timer paused' : `${taskLeft ?? 0} seconds to help`}</p>` : html`<p>Watch the TV. Cheer the other squads on!</p>`}
      </section>
      <section class="rescue-panel" aria-label="Your sleigh controls"><h2>🎛️ ${view.me.name}’s controls</h2><p>Listen for someone to call your name.</p>
      ${mine.controls.map(c => html`<div class=${`rescue-control rescue-${c.kind}`} data-control=${c.id} key=${c.id}>
        ${c.kind === 'dial' ? html`<label for=${`rescue-${c.id}`}>${c.icon} ${c.label}</label><input id=${`rescue-${c.id}`} type="range" min="0" max="3" step="1" value=${c.value} disabled=${s.paused || !task} aria-label=${c.label} aria-valuetext=${rescueValue(c.kind,c.value)} onChange=${e => { update(c, Number(e.target.value)); e.target.value = c.value; }} /><div class="rescue-dial-options">${[0,1,2,3].map(v => html`<button disabled=${s.paused || !task} aria-label=${`${c.label} ${v * 25}%`} aria-pressed=${c.value === v} onClick=${() => update(c,v)}>${v * 25}%</button>`)}</div>` : html`<button disabled=${s.paused || !task} class="rescue-main-control" aria-label=${c.label} aria-pressed=${c.kind === 'toggle' ? !!c.value : undefined} onClick=${() => update(c, c.kind === 'toggle' ? 1 - c.value : (c.value + 1) % 4)}><span class="rescue-control-icon">${c.icon}</span><span><strong>${c.label}</strong><small>${rescueValue(c.kind,c.value)}</small></span><b>${c.kind === 'toggle' ? (c.value ? '●' : '○') : '＋'}</b></button>`}
      </div>`)}
      </section>`}
  </main>`;
}
