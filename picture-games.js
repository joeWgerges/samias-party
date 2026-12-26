import { pace } from './util.js';
import { isPictureGame } from './public/picture-catalog.js';
import { boatGame } from './picture-boat.js';
import { factoryGame } from './picture-factory.js';
import { hideGame } from './picture-hide.js';
import { mashupGame } from './picture-mashup.js';
import { snackGame } from './picture-snack.js';
import { echoGame } from './picture-echo.js';
import { mittenGame } from './picture-mitten.js';
import { huntGame } from './picture-hunt.js';

const games = {
  boat: boatGame, factory: factoryGame, hide: hideGame, mashup: mashupGame,
  snack: snackGame, echo: echoGame, mitten: mittenGame, hunt: huntGame,
};

// Shared turn clock and per-game ledger. An award is applied to the party
// immediately. Finishing, replaying or returning to the lobby never pays twice.
export const pictureGames = {
  startPicture(game, mode) {
    this.pictureTotals = new Map();
    games[game].start(this, mode === 'kids' ? 'kids' : 'family');
  },

  pictureGo(scene, ms, nextLabel) {
    for (const id of scene.roster) {
      if (!this.pictureTotals.has(id) && this.players.has(id)) this.pictureTotals.set(id, 0);
    }
    const durationMs = Math.max(1, Math.round(pace(ms)));
    this.go({ ...scene, durationMs, nextLabel, paused: false, remainingMs: undefined }, durationMs, () => this.pictureNext());
  },

  pictureNext() {
    const s = this.scene;
    if (isPictureGame(s.type) && !s.paused && s.phase !== 'results') games[s.type].next(this);
  },

  pictureWaiting() {
    const s = this.scene;
    if (!s.paused && s.phase !== 'results') games[s.type].waiting?.(this);
  },

  picturePoints(id, points) {
    const s = this.scene;
    if (!Number.isSafeInteger(points) || points <= 0 || !isPictureGame(s.type) ||
        s.phase === 'results' || s.paused || !s.roster.includes(id) || !this.players.has(id)) return;
    this.pictureTotals.set(id, this.pictureTotals.get(id) + this.award(id, points));
  },

  pictureFinish() {
    const { type, mode, phase } = this.scene;
    if (!isPictureGame(type) || phase === 'results') return;
    const ranking = [...this.pictureTotals].filter(([id]) => this.players.has(id))
      .map(([id, points]) => ({ id, points })).sort((a, b) => b.points - a.points);
    for (const row of ranking) row.rank = ranking.findIndex(other => other.points === row.points) + 1;
    this.go({ type, phase: 'results', mode, roster: ranking.map(row => row.id), ranking });
  },

  pictureControls() {
    const s = this.scene;
    if (s.phase === 'results') return [
      { do: 'again', label: 'Play again' },
      { do: 'end', label: 'Pick another game', quiet: true },
    ];
    const controls = [];
    if (!s.paused && (s.phase === 'roundEnd' || s.nextLabel)) {
      controls.push({ do: 'next', label: s.nextLabel || (s.round === s.rounds ? 'See scores' : 'Next round') });
    }
    controls.push({ do: s.paused ? 'resume' : 'pause', label: s.paused ? 'Resume' : 'Pause', quiet: !!controls.length });
    controls.push({ do: 'end', label: 'End game', quiet: true });
    return controls;
  },

  pictureControl(msg) {
    const s = this.scene;
    if (msg.do === 'next') return this.pictureNext();
    if (msg.do === 'pause') {
      const remainingMs = s.endsAt - Date.now();
      if (remainingMs <= 0) return this.pictureNext();
      return this.go({ ...s, paused: true, remainingMs });
    }
    if (msg.do === 'resume') {
      // Resume the exact remaining time. durationMs stays unchanged so both
      // screens can locate their position in the same music or animation.
      this.go({ ...s, paused: false, remainingMs: undefined }, s.remainingMs, () => this.pictureNext());
      this.checkWaiting();
    }
  },

  pictureAct(id, msg) {
    const s = this.scene;
    if (s.paused || s.phase === 'results' || s.phase === 'roundEnd' || !s.roster.includes(id) ||
        msg.sceneId !== this.sceneId || !this.players.get(id)?.connected || Date.now() >= s.endsAt) return;
    games[s.type].act(this, id, msg);
  },

  pictureView(viewer, base) {
    const s = this.scene;
    const common = { ...base, mode: s.mode, roster: s.roster, playing: s.roster.includes(viewer),
      durationMs: s.durationMs, paused: !!s.paused, remainingMs: s.remainingMs };
    if (s.phase === 'results') return { ...common, ranking: s.ranking };
    // Each game has an explicit per-viewer projection. Never spread a private
    // scene onto a TV or a phone, including the phone running the party.
    return { ...common, ...games[s.type].view(this, viewer) };
  },
};
