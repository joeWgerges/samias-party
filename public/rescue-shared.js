export const RESCUE_MISSIONS = ['Reindeer engine', 'Star compass', 'Gift delivery'];
// Each seat has a different station. All use the same three gestures.
export const RESCUE_STATIONS = [
  [
    { kind: 'button', label: 'Jingle bell', icon: '🔔' },
    { kind: 'toggle', label: 'Reindeer engine', icon: '🦌' },
    { kind: 'dial', label: 'Cookie power', icon: '🍪' },
  ], [
    { kind: 'button', label: 'Star beacon', icon: '⭐' },
    { kind: 'toggle', label: 'Sleigh radio', icon: '📻' },
    { kind: 'dial', label: 'Cocoa heat', icon: '☕' },
  ], [
    { kind: 'button', label: 'Runway lamp', icon: '💡' },
    { kind: 'toggle', label: 'Toy sorter', icon: '🧸' },
    { kind: 'dial', label: 'Gift lift', icon: '🎁' },
  ], [
    { kind: 'button', label: 'North star', icon: '🌟' },
    { kind: 'toggle', label: 'Snow plow', icon: '❄️' },
    { kind: 'dial', label: 'Magic fuel', icon: '✨' },
  ],
];
export const rescueValue = (kind, value) => kind === 'toggle' ? (value ? 'ON' : 'OFF') : kind === 'dial' ? `${value * 25}%` : ['one light', 'two lights', 'three lights', 'four lights'][value];
