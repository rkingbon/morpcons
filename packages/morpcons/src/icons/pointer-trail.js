/** @mc-source  Pointer Trail: off ↔ on — the arrow pointer glides right and a row of fading dots follows behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polygon } from '../shapes.js';

const pointer = (x, y, L) => polygon([x, y], [x + L, y + L * 0.4], [x + L * 0.55, y + L * 0.55], [x + L * 0.4, y + L]);
const START = [4, 5];
const TRAIL = [[3.5, 7.5, 0.3], [6.5, 7.5, 0.55], [9.5, 7.3, 0.8]];
const dots = Object.fromEntries(TRAIL.map(([x, y, o], i) => [
  `t${i}`,
  { d: circle(START[0], START[1], 0.2), opacity: 0, on: { d: circle(x, y, 0.2), opacity: o } },
]));

export default registerMorpCon(defineMorpCon({
  name: 'pointer-trail',
  title: 'Pointer Trail',
  category: 'cursors',
  tier: 'paid',
  tags: ['pointer trail', 'accessibility', 'cursor', 'find', 'motion', 'mouse'],
  states: ['off', 'on'],
  duration: 620,
  parts: {
    pointer: { d: pointer(START[0], START[1], 13), on: { d: pointer(11.5, 6.5, 10.5) } },
    ...dots,
  },
  timing: {
    pointer: { span: 0.75, ease: 'inOut' },
    t0: { delay: 0.25, span: 0.75, ease: 'out' },
    t1: { delay: 0.2, span: 0.75, ease: 'out' },
    t2: { delay: 0.15, span: 0.75, ease: 'out' },
  },
}));
