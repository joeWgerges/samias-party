import { html, useLayoutEffect } from '/vendor/preact.js';
import { useSeconds } from '/shared.js';
import { RESCUE_MISSIONS, rescueValue } from '/rescue-shared.js';
import { ui } from '/i18n.js';

const phoneById = (view) => {
  const u = ui();
  const m = new Map(view.players.map((p) => [p.id, p]));
  return (id) => m.get(id) ?? { id, name: u ? u.someoneLeft : 'Someone who left', color: '#4B5563', motif: 'star' };
};

function locRescueVal(u, kind, value) {
  const raw = rescueValue(kind, value);
  return u?.rescueValues?.[raw] ?? raw;
}

export function RescuePhone({ view, send }) {
  const u = ui();
  const s = view.scene, mine = s.mine;
  useLayoutEffect(() => window.scrollTo(0, 0), [s.phase, s.round]);
  const who = phoneById(view), seconds = useSeconds(s.endsAt), taskLeft = useSeconds(mine?.task?.expiresAt);
  const frozen = s.paused ? Math.ceil(s.remainingMs / 1000) : seconds;
  const update = (c, value) => send({ t: 'rescueSet', sceneId: view.sceneId, control: c.id, revision: c.revision, value });
  if (s.phase === 'results') {
    const row = s.ranking.find((r) => r.id === view.me.id);
    return html`<main class="screen rescue-phone rescue-finale"><span class="rescue-emoji">${s.win ? '🎅' : '🛷'}</span><p class="kicker">${u ? u.rescueTitle : 'Save Santa!'}</p><h1>${s.win ? (u ? u.rescueSavedTitle : 'You saved Christmas!') : (u ? u.rescueNewPlan : 'Time for a new plan')}</h1><p>${s.win ? (u ? u.rescueSavedBody : 'The whole family brought Santa home.') : (u ? u.rescueTryAgain : 'The sleigh needs another rescue. Try again together!')}</p>${row && html`<section class="patch"><strong>${u ? u.gainPoints(row.points) : `+${row.points} points`}</strong><p>${u ? u.rescueRepairsCount(row.repairs) : `${row.repairs} successful ${row.repairs === 1 ? 'repair' : 'repairs'}`}</p></section>`}<p>${u ? u.rescueMissionsComplete(s.missions.length) : `${s.missions.length} of 3 missions complete`}</p></main>`;
  }
  const missionEn = RESCUE_MISSIONS[s.round - 1];
  const missionTitle = u?.rescueMissions?.[missionEn] ?? missionEn;
  if (s.phase === 'missionEnd') return html`<main class="screen rescue-phone rescue-finale"><span class="rescue-emoji">✨</span><p class="kicker">${u ? u.rescueMissionComplete(s.round) : `Mission ${s.round} complete`}</p><h1>${u ? u.rescueRepaired(missionTitle) : `${missionEn} repaired!`}</h1><p>${u ? u.rescueFamilyPlus100 : 'The whole family takes +100 points.'}</p><section class="patch"><strong>${u ? u.rescueSleighHealth(s.health) : `${s.health}% sleigh health`}</strong><p>${s.round === 3 ? (u ? u.rescueAllThreeDone : 'All three missions complete. See the final rescue score!') : (u ? u.rescueCatchBreath : 'Catch your breath. The admin starts the next mission.')}</p></section></main>`;
  const task = mine?.task;
  const podName = mine ? (u?.rescuePods?.[mine.pod] ?? mine.pod) : '';
  const taskControl = task ? (u?.rescueControls?.[task.control] ?? task.control) : '';
  const taskVal = task ? locRescueVal(u, task.kind, task.value) : '';
  return html`<main class="screen rescue-phone rescue-active">
    <header><div><p class="kicker">${u ? u.rescueHeaderOf(s.round) : `Save Santa! · ${s.round} of 3`}</p><h1>${missionTitle}</h1></div><span class="timer" aria-label="Mission time">${frozen ?? 60}</span></header>
    <div class="rescue-meter"><span>${u ? u.rescueHealthShort(s.health) : `🛷 ${s.health}% health`}</span><span>${u ? u.rescueRepairsProgress(s.completed, s.goal) : `${s.completed} / ${s.goal} repairs`}</span></div>
    ${s.paused && html`<p class="rescue-pause" role="status">${s.autoPaused ? (u ? u.rescueAutoPaused : 'Waiting for a teammate to reconnect.') : (u ? u.rescueManualPaused : 'Mission paused. Take a breath!')}</p>`}
    ${!mine ? html`<section class="patch rescue-call"><h2>${u ? u.rescueCheerFamily : 'Cheer the family on!'}</h2><p>${s.round < 3 ? (u ? u.rescueJoinNextMission : 'You can join at the next mission.') : (u ? u.rescueJoinNextRescue : 'Join us on the next rescue!')}</p></section>` : html`

      <section class="patch rescue-call" aria-live="polite"><p class="rescue-call-label">${task ? (u ? u.rescueTellTeammate(podName) : `📣 Tell your teammate · ${mine.pod}`) : (u ? u.rescueSquadDone : '✓ Squad mission complete')}</p>
        ${task ? html`<h2>${who(task.target).name},</h2><p class="rescue-command">${u ? u.rescueSetPre : 'Set '}<strong>${taskControl}</strong>${u ? u.rescueSetMid : ' to '}<b>${taskVal}</b>!</p><p class="rescue-task-time">${s.paused ? (u ? u.timerPaused : 'Timer paused') : (u ? u.rescueSecondsHelp(taskLeft ?? 0) : `${taskLeft ?? 0} seconds to help`)}</p>` : html`<p>${u ? u.rescueWatchCheer : 'Watch the TV. Cheer the other squads on!'}</p>`}
      </section>
      <section class="rescue-panel" aria-label="Your sleigh controls"><h2>${u ? u.rescueControlsTitle(view.me.name) : `🎛️ ${view.me.name}’s controls`}</h2><p>${u ? u.rescueListenName : 'Listen for someone to call your name.'}</p>
      ${mine.controls.map((c) => {
        const cLabel = u?.rescueControls?.[c.label] ?? c.label;
        const cVal = locRescueVal(u, c.kind, c.value);
        return html`<div class=${`rescue-control rescue-${c.kind}`} data-control=${c.id} key=${c.id}>
          ${c.kind === 'dial' ? html`<label for=${`rescue-${c.id}`}>${c.icon} ${cLabel}</label><input id=${`rescue-${c.id}`} type="range" min="0" max="3" step="1" value=${c.value} disabled=${s.paused || !task} aria-label=${cLabel} aria-valuetext=${cVal} onChange=${(e) => { update(c, Number(e.target.value)); e.target.value = c.value; }} /><div class="rescue-dial-options">${[0, 1, 2, 3].map((v) => html`<button disabled=${s.paused || !task} aria-label=${`${cLabel} ${v * 25}%`} aria-pressed=${c.value === v} onClick=${() => update(c, v)}>${v * 25}%</button>`)}</div>` : html`<button disabled=${s.paused || !task} class="rescue-main-control" aria-label=${cLabel} aria-pressed=${c.kind === 'toggle' ? !!c.value : undefined} onClick=${() => update(c, c.kind === 'toggle' ? 1 - c.value : (c.value + 1) % 4)}><span class="rescue-control-icon">${c.icon}</span><span><strong>${cLabel}</strong><small>${cVal}</small></span><b>${c.kind === 'toggle' ? (c.value ? '●' : '○') : '＋'}</b></button>`}
        </div>`;
      })}
      </section>`}
  </main>`;
}
