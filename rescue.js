import { shuffle } from './util.js';
import { RESCUE_STATIONS, RESCUE_MISSIONS } from './public/rescue-shared.js';
const SQUAD_NAMES = ['Snowflakes', 'Jingle bells', 'Candy canes', 'Shooting stars', 'Snowmen', 'Reindeer', 'Gingerbread', 'Northern lights', 'Polar bears', 'Holly leaves', 'Toy makers', 'Sleigh riders', 'Christmas stars'];
const TASK_MS = [18_000, 15_000, 12_000];
const signature = (p) => p.scene.roster.filter(id => p.players.get(id)?.connected).sort().join(',');
export const rescue = {
  startRescue() { this.rescueMission(1, { records: new Map(), missions: [], health: 100 }); },
  rescueMission(round, game = this.scene) {
    if (round > 3) return this.rescueResults(true, game);
    if (this.online().length < 2) return this.rescueResults(false, game);
    const roster = this.online().map(p => p.id);
    for (const id of roster) if (!game.records.has(id)) game.records.set(id, { repairs: 0, points: 0 });
    const s = { type: 'rescue', phase: 'mission', round, rounds: 3, records: game.records, missions: game.missions, health: game.health,
      roster, controls: new Map(), tasks: new Map(), pods: [], completed: 0, goal: 0, events: [], revision: 0, paused: false, presence: '', lastInput: new Map(), serial: 0 };
    this.go(s, 60_000, () => this.rescueResults(false));
    this.rescueRebuild();
    this.rescueTicker();
  },
  rescueTicker() { clearInterval(this.ticker); this.ticker = setInterval(() => this.rescueTick(), 250); },
  rescueRebuild() {
    const s = this.scene;
    const ids = shuffle(s.roster.filter(id => this.players.get(id)?.connected));
    s.presence = signature(this);
    if (ids.length < 2) return;
    const oldCompleted = s.completed;
    const count = Math.ceil(ids.length / 4);
    s.pods = Array.from({ length: count }, (_, i) => ({ id: i, name: SQUAD_NAMES[i] ?? `Rescue crew ${i + 1}`, ids: [], completed: 0, goal: 0 }));
    ids.forEach((id, i) => s.pods[i % count].ids.push(id));
    s.tasks.clear();
    // Share credit across rebuilt squads without dropping a repair when
    // squads have unequal sizes. Each squad needs three repairs per member.
    for (const pod of s.pods) pod.goal = pod.ids.length * 3;
    let credit = Math.min(oldCompleted, ids.length * 3);
    while (credit > 0) {
      for (const pod of s.pods) if (credit && pod.completed < pod.goal) {
        pod.completed++;
        credit--;
      }
    }
    for (const pod of s.pods) {
      pod.ids.forEach((id, index) => {
        const station = RESCUE_STATIONS[(index + s.round - 1) % RESCUE_STATIONS.length];
        const old = s.controls.get(id);
        s.controls.set(id, station.map((c, i) => ({
          ...c, id: `${id}-${i}`, value: old?.[i].value ?? 0, revision: old ? old[i].revision + 1 : 0,
        })));
      });
      for (const id of pod.ids) this.rescueTask(id);
    }
    s.goal = s.pods.reduce((n, p) => n + p.goal, 0);
    s.completed = s.pods.reduce((n, p) => n + p.completed, 0);
    if (s.paused) s.pausedAt = Date.now();
    if (s.completed >= s.goal) this.rescueMissionEnd();
  },
  rescueTask(id) {
    const s = this.scene, pod = s.pods.find(p => p.ids.includes(id));
    if (!pod || pod.completed >= pod.goal) { s.tasks.delete(id); return; }
    const at = pod.ids.indexOf(id), target = pod.ids[(at + 1) % pod.ids.length];
    const controls = s.controls.get(target);
    const previous = s.tasks.get(id);
    const eligible = controls.filter(c => c.id !== previous?.controlId);
    const control = eligible[Math.floor(Math.random() * eligible.length)];
    const max = control.kind === 'toggle' ? 2 : 4;
    const value = control.kind === 'button' ? (control.value + 1) % max : (control.value + 1 + Math.floor(Math.random() * (max - 1))) % max;
    s.tasks.set(id, { id: ++s.serial, target, controlId: control.id, control: control.label, kind: control.kind, value, expiresAt: Date.now() + TASK_MS[s.round - 1] });
  },
  rescueTick() {
    const s = this.scene;
    if (s.type !== 'rescue' || s.phase !== 'mission' || s.paused) return;
    if (Date.now() >= s.endsAt) return this.rescueResults(false);
    const prior = s.revision;
    for (const [id, task] of [...s.tasks]) {
      if (Date.now() < task.expiresAt) continue;
      // Preserve small-room difficulty; large rooms share the same damage budget.
      s.missDebt = (s.missDebt ?? 0) + (s.roster.length > 24 ? 6 / s.pods.length : Math.ceil(6 / s.pods.length));
      const damage = Math.floor(s.missDebt + 1e-9);
      s.missDebt -= damage;
      s.health = Math.max(0, s.health - damage);
      s.events.push({ n: ++s.revision, id, kind: 'miss', at: Date.now() });
      s.events = s.events.slice(-5);
      if (!s.health) return this.rescueResults(false);
      this.rescueTask(id);
    }
    // Each client already counts down its own timer. Broadcast only real changes.
    if (prior !== s.revision) this.changed();
  },
  rescueAct(id, msg) {
    const s = this.scene;
    if (s.type !== 'rescue' || s.phase !== 'mission' || s.paused || msg.t !== 'rescueSet' || msg.sceneId !== this.sceneId || !this.players.get(id)?.connected) return;
    const control = s.controls.get(id)?.find(c => c.id === msg.control);
    if (!s.tasks.has(id) || !control || control.revision !== msg.revision || !Number.isInteger(msg.value) || msg.value < 0 || msg.value >= (control.kind === 'toggle' ? 2 : 4) || control.value === msg.value) return;
    if (control.kind === 'button' && msg.value !== (control.value + 1) % 4) return;
    if (Date.now() - (s.lastInput.get(id) ?? -Infinity) < 180) return;
    if (Date.now() >= s.endsAt) return this.rescueResults(false);
    s.lastInput.set(id, Date.now()); control.value = msg.value; control.revision++;
    const entry = [...s.tasks].find(([, task]) => task.target === id && task.controlId === control.id && task.value === control.value);
    if (entry) {
      const [caller, task] = entry;
      if (Date.now() >= task.expiresAt) { this.rescueTick(); return; }
      const pod = s.pods.find(p => p.ids.includes(id));
      pod.completed++; s.completed++;
      s.records.get(id).repairs++;
      s.events.push({ n: ++s.revision, id, kind: 'repair', at: Date.now() }); s.events = s.events.slice(-5);
      this.rescueTask(caller);
      if (pod.completed >= pod.goal) for (const member of pod.ids) s.tasks.delete(member);
      if (s.pods.every(p => p.completed >= p.goal)) return this.rescueMissionEnd();
    }
    this.changed();
  },
  rescueMissionEnd() {
    const s = this.scene;
    if (s.type !== 'rescue' || s.phase !== 'mission') return;
    for (const id of s.roster) if (this.players.has(id)) { this.award(id, 100); s.records.get(id).points += 100; }
    s.missions.push({ round: s.round, title: RESCUE_MISSIONS[s.round - 1], completed: s.completed, goal: s.goal, success: true });
    this.go({ ...s, phase: 'missionEnd', paused: false });
  },
  rescueResults(win, game = this.scene) {
    if (game.phase === 'results') return;
    if (win) for (const [id, record] of game.records) if (this.players.has(id)) { this.award(id, 200); record.points += 200; }
    const ranking = [...game.records].filter(([id]) => this.players.has(id)).map(([id, r]) => ({ id, ...r })).sort((a, b) => b.repairs - a.repairs);
    this.go({ type: 'rescue', phase: 'results', rounds: 3, round: game.round ?? 1, win, health: game.health, missions: game.missions, ranking, completed: game.completed ?? 0, goal: game.goal ?? 0, pods: game.pods ?? [], roster: game.roster ?? [] });
  },
  rescueControls() {
    const s = this.scene, end = { do: 'end', label: 'End game', quiet: true };
    if (s.phase === 'results') return [{ do: 'again', label: 'Rescue again' }, { do: 'end', label: 'Pick another game', quiet: true }];
    if (s.phase === 'missionEnd') return [{ do: 'next', label: s.round === 3 ? 'See rescue results' : 'Next mission' }, end];
    return [{ do: s.paused ? 'resume' : 'pause', label: s.paused ? 'Resume mission' : 'Pause mission' }, end];
  },
  rescueControl(msg) {
    const s = this.scene;
    if (s.phase === 'missionEnd' && msg.do === 'next') return this.rescueMission(s.round + 1);
    if (s.phase !== 'mission') return;
    if (msg.do === 'pause' && !s.paused) {
      const now = Date.now();
      this.go({ ...s, paused: true, pausedAt: now, remainingMs: Math.max(1, s.endsAt - now), autoPaused: false });
    } else if (msg.do === 'resume' && s.paused && s.roster.filter(id => this.players.get(id)?.connected).length >= 2) {
      const duration = Date.now() - s.pausedAt;
      for (const task of s.tasks.values()) task.expiresAt += duration;
      this.go({ ...s, paused: false, autoPaused: false, remainingMs: undefined }, s.remainingMs, () => this.rescueResults(false));
      this.rescueTicker();
    }
  },
  rescueWaiting() {
    const s = this.scene;
    if (s.type !== 'rescue' || s.phase !== 'mission' || s.presence === signature(this)) return;
    const count = s.roster.filter(id => this.players.get(id)?.connected).length;
    if (count < 2) {
      s.presence = signature(this);
      if (!s.paused) { this.rescueControl({ do: 'pause' }); this.scene.autoPaused = true; }
      this.changed(); return;
    }
    this.rescueRebuild();
    if (s.autoPaused) this.rescueControl({ do: 'resume' });
    this.changed();
  },
  rescueView(viewer, base) {
    const s = this.scene;
    const pub = { ...base, health: s.health, completed: s.completed, goal: s.goal, missions: s.missions, pods: s.pods, roster: s.roster, paused: s.paused, autoPaused: s.autoPaused, remainingMs: s.remainingMs, events: s.events ?? [], revision: s.revision ?? 0, playing: s.roster.includes(viewer) };
    if (s.phase === 'results') return { ...pub, win: s.win, ranking: s.ranking };
    const pod = s.pods.find(p => p.ids.includes(viewer));
    return { ...pub, mine: pod ? { task: s.phase === 'mission' ? s.tasks.get(viewer) ?? null : null, controls: s.controls.get(viewer), repairs: s.records.get(viewer)?.repairs ?? 0, pod: pod.name } : null };
  },
};
