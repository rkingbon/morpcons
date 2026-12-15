/** @mc-source  Dashed Arrow: idle → moving — the dashes march into the arrowhead, a new one fading in at the tail. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const P = 5; // dash period
const dash = (x) => line(x, 12, x + 2, 12);

export default registerMorpCon(defineMorpCon({
  name: 'arrow-dashed',
  title: 'Dashed Arrow',
  category: 'pointers',
  tier: 'paid',
  tags: ['dashed arrow', 'pending', 'dotted', 'in transit', 'optional', 'flow'],
  states: ['idle', 'moving'],
  duration: 420,
  parts: {
    d0: { d: dash(3) },
    d1: { d: dash(8) },
    d2: { d: dash(13) },
    d3: { d: line(18, 12, 20, 12) },
    head: { d: poly([14.5, 6.5], [20, 12], [14.5, 17.5]), moving: { x: 0.5 } },
  },
  loops: {
    moving: (t) => {
      const o = ((t / 700) % 1) * P;
      const k = o / P;
      return {
        d0: { x: o, opacity: Math.min(1, k * 2.5) },
        d1: { x: o },
        d2: { x: o, opacity: 1 - Math.max(0, k - 0.6) / 0.4 },
        d3: { opacity: 1 },
      };
    },
  },
  transitions: {
    'idle>moving': { head: { ease: 'outBack' } },
  },
}));
