/** @mc-source  Treadmill: off ↔ running — the console lights up and the belt marks scroll backward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

// Belt marks: 4 dots 4 apart that scroll left and fade in/out at the belt ends.
const XS = [7, 11, 15, 19];
const marks = {};
XS.forEach((x, i) => {
  marks[`m${i}`] = { d: line(x - 0.6, 18.5, x + 0.6, 18.5), opacity: i === 3 ? 0 : 1, running: { opacity: 1 } };
});
const ramp = (x) => Math.max(0, Math.min(1, (x - 3) / 2, (19 - x) / 2));

export default registerMorpCon(defineMorpCon({
  name: 'treadmill',
  title: 'Treadmill',
  category: 'fitness',
  tier: 'paid',
  tags: ['treadmill', 'running', 'gym', 'machine', 'cardio'],
  states: ['off', 'running'],
  duration: 520,
  parts: {
    deck: { d: rect(2, 16, 20, 5, 2.5) },
    upright: { d: line(19.5, 16, 17, 8) },
    rail: { d: poly([17.6, 10], [11.5, 10]) },
    console: { d: rect(13.5, 3, 7, 4.5, 1.2), origin: [17, 5.25], running: { fill: 1 } },
    ...marks,
  },
  loops: {
    running: (t) => {
      const off = (t * 0.008) % 4;
      return Object.fromEntries(XS.map((x, i) => [`m${i}`, { x: -off, opacity: ramp(x - off) }]));
    },
  },
  transitions: {
    'off>running': { console: { pop: 0.12, ease: 'out' } },
    'running>off': { console: { span: 0.6 } },
  },
}));
