/** @mc-source  Grain: off ↔ on — noise specks sprinkle in over the disc one after another, then shimmer. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const DOTS = [[8.5, 8.5], [14, 7.5], [11.5, 12], [16.5, 12.5], [8, 15.5], [13.5, 16.5]];
const ORDER = [2, 5, 0, 3, 1, 4];
const parts = { disc: { d: circle(12, 12, 9) } };
DOTS.forEach(([x, y], i) => {
  parts[`g${i}`] = { d: circle(x, y, 0.75), fill: 1, scale: 0, origin: [x, y], on: { scale: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'grain',
  title: 'Grain',
  category: 'creative',
  tier: 'paid',
  tags: ['grain', 'noise', 'texture', 'film'],
  states: ['off', 'on'],
  duration: 560,
  parts,
  loops: {
    on: (t) => Object.fromEntries(DOTS.map((_, i) => [`g${i}`, { opacity: 0.75 + 0.25 * Math.sin(t / 180 + i * 1.7) }])),
  },
  transitions: {
    'off>on': Object.fromEntries(DOTS.map((_, i) => [`g${i}`, { delay: ORDER[i] * 0.09, span: 0.5, ease: 'outBack', pop: 0.4 }])),
    'on>off': Object.fromEntries(DOTS.map((_, i) => [`g${i}`, { delay: ORDER[i] * 0.06, span: 0.5 }])),
  },
}));
