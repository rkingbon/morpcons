/** @mc-source  Gear Shift: p → r → n → d — the lever knob slides down the gate from position to position and that position's tick stretches out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

// The state "d" shares its key with the path `d`, so it can't carry overrides. Every part keeps one path
// and moves with attributes; the base attributes are the "d" (drive) pose, and p / r / n override them.
const STATES = ['p', 'r', 'n', 'd'];
const ys = [5.5, 9.8, 14.1, 18.4];
const pose = (i, fn) => Object.fromEntries(STATES.slice(0, 3).map((s, j) => [s, fn(i, j)]));
const tick = (i, j) => (i === j ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0.55 });

export default registerMorpCon(defineMorpCon({
  name: 'gear-shift',
  title: 'Gear Shift',
  category: 'vehicles',
  tier: 'paid',
  tags: ['gear', 'shift', 'transmission', 'park', 'drive'],
  states: STATES,
  duration: 420,
  parts: {
    gate: { d: rect(9.5, 2.5, 7, 19, 3.5) },
    knob: { d: circle(13, ys[0], 1.2), fill: 1, y: ys[3] - ys[0], ...pose(0, (_, j) => ({ y: ys[j] - ys[0] })) },
    ...Object.fromEntries(ys.map((y, i) => [`t${i}`, {
      d: line(3.5, y, 7.5, y), origin: [7.5, y], ...tick(i, 3), ...pose(i, tick),
    }])),
  },
  timing: { knob: { ease: 'outBack' } },
}));
