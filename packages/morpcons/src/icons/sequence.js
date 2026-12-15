/** @mc-source  Sequence: idle ↔ next — the row of growing dots steps left and a fourth, larger dot slides in at the end. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const B = 15; // shared baseline (dot bottoms)
const dot = (x, r) => circle(x, B - r, r);

export default registerMorpCon(defineMorpCon({
  name: 'sequence',
  title: 'Sequence',
  category: 'math',
  tier: 'paid',
  tags: ['sequence', 'series', 'pattern', 'next', 'progression'],
  states: ['idle', 'next'],
  duration: 680,
  parts: {
    a: { d: dot(5, 1.3), fill: 1, next: { d: dot(3.5, 1) } },
    b: { d: dot(11, 2), fill: 1, next: { d: dot(8.2, 1.6) } },
    c: { d: dot(18, 2.8), fill: 1, next: { d: dot(13.6, 2.2) } },
    d: { d: dot(23, 2.2), fill: 1, opacity: 0, next: { d: dot(19.3, 2.9), opacity: 1 } },
    base: { d: 'M 3 19 L 21 19', opacity: 0.4 },
  },
  timing: {
    a: { span: 0.6, ease: 'inOut' },
    b: { delay: 0.05, span: 0.6, ease: 'inOut' },
    c: { delay: 0.1, span: 0.6, ease: 'inOut' },
    d: { delay: 0.3, span: 0.7, ease: 'outBack' },
  },
  transitions: {
    'next>idle': { d: { delay: 0, span: 0.5, ease: 'in' }, a: { delay: 0.25, span: 0.75 }, b: { delay: 0.25, span: 0.75 }, c: { delay: 0.25, span: 0.75 } },
  },
}));
