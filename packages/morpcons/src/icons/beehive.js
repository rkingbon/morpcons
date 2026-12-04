/** @mc-source  Beehive: quiet ↔ buzzing — three bees leave the entrance and keep circling the hive on small looping paths. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

const hive = blob([[7, 20.5, 0], [7.3, 14], [9, 9.5], [12, 7], [15, 9.5], [16.7, 14], [17, 20.5, 0]]);
const E = [12, 18.2]; // entrance
const bees = [[3.8, 10], [20.2, 8], [20, 15.5]];

export default registerMorpCon(defineMorpCon({
  name: 'beehive',
  title: 'Beehive',
  category: 'outdoors',
  tier: 'paid',
  tags: ['beehive', 'hive', 'honey', 'bees', 'apiary'],
  states: ['quiet', 'buzzing'],
  duration: 600,
  parts: {
    hive: { d: hive },
    band0: { d: line(7.8, 12, 16.2, 12) },
    band1: { d: line(7.1, 15.5, 16.9, 15.5) },
    door: { d: circle(E[0], E[1], 1), fill: 1 },
    ...Object.fromEntries(bees.map(([x, y], i) => [`b${i}`, {
      d: circle(x, y, 1), fill: 1, opacity: 0, x: E[0] - x, y: E[1] - y, scale: 0.4, origin: [x, y],
      buzzing: { opacity: 1, x: 0, y: 0, scale: 1 },
    }])),
  },
  loops: {
    buzzing: (t) => {
      const out = {};
      bees.forEach((_, i) => {
        const a = (t / 900) * Math.PI * 2 + i * 2.1;
        out[`b${i}`] = { x: Math.cos(a) * 1, y: Math.sin(a * 1.3) * 1 };
      });
      return out;
    },
  },
  transitions: {
    'quiet>buzzing': {
      b0: { span: 0.6, ease: 'out' }, b1: { delay: 0.15, span: 0.6, ease: 'out' }, b2: { delay: 0.3, span: 0.6, ease: 'out' },
    },
    'buzzing>quiet': {
      b2: { span: 0.6, ease: 'in' }, b1: { delay: 0.15, span: 0.6, ease: 'in' }, b0: { delay: 0.3, span: 0.6, ease: 'in' },
    },
  },
}));
