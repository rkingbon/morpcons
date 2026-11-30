/** @mc-source  Hourglass: idle ↔ running — sand drains to the bottom, then the glass flips over, again and again. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polygon } from '../shapes.js';

const o = { origin: [12, 12] };
const CYCLE = 2200;
const DRAIN = 1600;
const MID = 0.6; // running-state base scale of both sand piles (loop multiplies from there)

export default registerMorpCon(defineMorpCon({
  name: 'hourglass',
  title: 'Hourglass',
  category: 'time',
  tier: 'paid',
  tags: ['hourglass', 'wait', 'loading', 'time', 'pending', 'sand timer', 'running', 'busy'],
  states: ['idle', 'running'],
  duration: 520,
  parts: {
    capTop: { d: line(5, 3, 19, 3), ...o },
    capBottom: { d: line(5, 21, 19, 21), ...o },
    left: { d: poly([7, 3], [7, 6.5], [11.2, 12], [7, 17.5], [7, 21]), ...o },
    right: { d: poly([17, 3], [17, 6.5], [12.8, 12], [17, 17.5], [17, 21]), ...o },
    sandA: { d: polygon([9, 7.5], [15, 7.5], [12, 11]), fill: 1, ...o, running: { scale: MID } },
    sandB: { d: polygon([12, 16], [15, 19], [9, 19]), fill: 1, ...o, scale: 0, running: { scale: MID } },
  },
  loops: {
    running: (t) => {
      const k = Math.floor(t / CYCLE);
      const u = t % CYCLE;
      const p = Math.min(1, u / DRAIN); // drain progress
      const q = u < DRAIN ? 0 : (u - DRAIN) / (CYCLE - DRAIN); // flip progress
      const flip = 180 * (k + (q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2));
      const full = Math.max(0.001, 1 - p);
      const empty = Math.max(0.001, p);
      const [a, b] = k % 2 === 0 ? [full, empty] : [empty, full];
      const g = { rotate: flip };
      return {
        capTop: g, capBottom: g, left: g, right: g,
        sandA: { rotate: flip, scale: a / MID },
        sandB: { rotate: flip, scale: b / MID },
      };
    },
  },
  transitions: {
    'idle>running': { capTop: { pop: 0.06 }, capBottom: { pop: 0.06 } },
  },
}));
