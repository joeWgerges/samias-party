// Only diff a view after Party has projected it for this exact viewer.
// Fingerprints are JSON snapshots because some game engines mutate live
// objects between broadcasts. Each socket owns its own prior projection.
function snapshot(fields, cache) {
  const values = new Map();
  for (const [key, value] of Object.entries(fields)) {
    if (value === undefined) continue;
    if (cache && (key === 'games' || key === 'links')) {
      values.set(key, cache[key] ??= JSON.stringify(value));
    } else {
      values.set(key, JSON.stringify(value));
    }
  }
  return values;
}

function difference(before, current, fields) {
  let changed, removed;
  for (const [key, encoded] of current) {
    if (encoded !== before.get(key)) (changed ??= {})[key] = fields[key];
  }
  for (const key of before.keys()) {
    if (!current.has(key)) (removed ??= []).push(key);
  }
  return { changed, removed };
}

export function createViewStream() {
  let last;
  return (view, backup, common = {}) => {
    if (view.players.length <= 24) {
      last = undefined;
      return { t: 'view', view, backup };
    }
    const { now, scene, players, ...header } = view;
    const before = last;
    last = {
      seat: view.me?.id, code: view.roomCode, sceneId: view.sceneId,
      header: snapshot(header, common), scene: snapshot(scene),
      players: common.playerRows ??= players.map(p => JSON.stringify(p)),
    };
    if (!before || before.seat !== last.seat || before.code !== last.code) return { t: 'view', view, backup };

    const fields = difference(before.header, last.header, header);
    const patch = { t: 'update', now, from: before.sceneId, backup, ...fields };
    const rows = [];
    for (let i = 0; i < players.length; i++) {
      if (before.players[i] !== last.players[i]) rows.push([i, players[i]]);
    }
    if (rows.length || before.players.length !== players.length) patch.players = { size: players.length, rows };
    if (before.sceneId !== last.sceneId) {
      patch.changed.scene = scene;
    } else {
      const delta = difference(before.scene, last.scene, scene);
      // Joining and changing phase always carries a complete arena. During
      // play the canvas already follows the separate, faster tick stream.
      if (scene.type === 'snow' && scene.phase === 'play' && delta.changed?.state) {
        delete delta.changed.state;
        if (!Object.keys(delta.changed).length) delta.changed = undefined;
      }
      if (delta.changed) patch.scene = delta.changed;
      if (delta.removed) patch.unset = delta.removed;
    }
    // A private action often changes only the acting phone's projection.
    if (!patch.changed && !patch.removed && !patch.players && !patch.scene && !patch.unset && !backup) return null;
    return patch;
  };
}
