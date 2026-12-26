// A WebSocket delivers updates in order. New connections always start with a
// full view. Never combine a new round's private fields with the previous one.
export function applyViewUpdate(previous, update) {
  if (!previous || update.from !== previous.sceneId) throw Error('A fresh room view is needed');
  const next = { ...previous, ...update.changed, now: update.now };
  for (const key of update.removed ?? []) delete next[key];
  if (update.players) {
    const roster = previous.players.slice(0, update.players.size);
    for (const [index, player] of update.players.rows) roster[index] = player;
    next.players = roster;
  }
  if (update.scene || update.unset) {
    next.scene = { ...previous.scene, ...update.scene };
    for (const key of update.unset ?? []) delete next.scene[key];
  }
  return next;
}
