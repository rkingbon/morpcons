/** @mc-source  Database: idle → syncing → synced — the layers pulse top to bottom, then a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const top = 'M 3 5 A 9 3 0 0 1 21 5 A 9 3 0 0 1 3 5';
const pulse = (t, phase) => {
  const w = 0.5 + 0.5 * Math.cos(((t / 1000) - phase) * Math.PI * 2);
  return { opacity: 0.35 + 0.65 * w, scale: 1 + 0.04 * w };
};

export default registerMorpCon(defineMorpCon({
  name: 'database',
  title: 'Database',
  category: 'developer',
  tier: 'paid',
  tags: ['database', 'storage', 'server', 'data', 'sync', 'syncing', 'synced', 'backup'],
  states: ['idle', 'syncing', 'synced'],
  revert: { synced: 1800 },
  duration: 480,
  parts: {
    top: { d: top, origin: [12, 5] },
    walls: { d: 'M 3 5 L 3 19 A 9 3 0 0 0 21 19 L 21 5' , origin: [12, 19] },
    middle: { d: 'M 3 12 A 9 3 0 0 0 21 12', origin: [12, 13.5], synced: { draw: 0 } },
    check: { d: poly([8.5, 12.8], [11, 15.3], [15.5, 10.8]), draw: 0, synced: { draw: 1 } },
  },
  loops: {
    syncing: (t) => ({ top: pulse(t, 0), middle: pulse(t, 0.2), walls: pulse(t, 0.4) }),
  },
  transitions: {
    'syncing>synced': { middle: { span: 0.4 }, check: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.15 } },
    'synced>idle': { check: { span: 0.4 }, middle: { delay: 0.35, span: 0.65 } },
  },
}));
