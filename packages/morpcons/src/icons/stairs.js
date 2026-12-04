/** @mc-source  Stairs: idle ↔ climbing — a ball hops up the staircase one tread at a time. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const stairs = 'M 3 20 L 7.5 20 L 7.5 15.5 L 12 15.5 L 12 11 L 16.5 11 L 16.5 6.5 L 21 6.5 L 21 20 Z';
const TREADS = [[5.25, 17.75], [9.75, 13.25], [14.25, 8.75], [18.75, 4.25]];
const TOP = TREADS[3];

export default registerMorpCon(defineMorpCon({
  name: 'stairs',
  title: 'Stairs',
  category: 'architecture',
  tier: 'paid',
  tags: ['stairs', 'steps', 'staircase', 'climb', 'floor'],
  states: ['idle', 'climbing'],
  duration: 560,
  parts: {
    stairs: { d: stairs },
    ball: {
      d: circle(TOP[0], TOP[1], 0),
      fill: 1,
      opacity: 0,
      climbing: { d: circle(TOP[0], TOP[1], 1.1), opacity: 1 },
    },
  },
  loops: {
    // Starts and ends on the top tread; in between fades, reappears at the bottom and hops up tread by tread.
    climbing: (t) => {
      const p = (t / 2200) % 1;
      if (p < 0.12) return { ball: { opacity: 1 - p / 0.12 } };
      if (p < 0.2) return { ball: { x: TREADS[0][0] - TOP[0], y: TREADS[0][1] - TOP[1], opacity: (p - 0.12) / 0.08 } };
      const q = (p - 0.2) / 0.8;
      const hop = Math.min(2, Math.floor(q * 3));
      const k = Math.min(1, (q * 3 - hop) / 0.6);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      const a = TREADS[hop];
      const b = TREADS[hop + 1];
      const x = a[0] + (b[0] - a[0]) * e;
      const y = a[1] + (b[1] - a[1]) * e - 2.2 * Math.sin(k * Math.PI);
      return { ball: { x: x - TOP[0], y: y - TOP[1] } };
    },
  },
  transitions: {
    'idle>climbing': { ball: { span: 0.6, ease: 'outBack' } },
    'climbing>idle': { ball: { span: 0.5, ease: 'in' } },
  },
}));
