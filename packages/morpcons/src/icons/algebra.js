/** @mc-source  Algebra: unsolved ↔ solved — the question mark after "x =" flips into a 2 with a small pop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const Q = 'M 15.8 8.2 C 15.8 4.8 21.2 4.8 21.2 8.2 C 21.2 10.6 18.5 10.8 18.5 13.6 L 18.5 14';
const TWO = 'M 15.8 8.2 C 15.8 4.8 21.2 4.8 21.2 8.2 C 21.2 11 16.6 13.2 15.8 18 L 21.4 18';

export default registerMorpCon(defineMorpCon({
  name: 'algebra',
  title: 'Algebra',
  category: 'math',
  tier: 'paid',
  tags: ['algebra', 'equation', 'solve', 'x', 'unknown', 'math'],
  states: ['unsolved', 'solved'],
  duration: 600,
  parts: {
    xa: { d: line(2.5, 9, 7.5, 17) },
    xb: { d: line(7.5, 9, 2.5, 17) },
    eq1: { d: line(9.8, 11, 13.6, 11) },
    eq2: { d: line(9.8, 15, 13.6, 15) },
    q: { d: Q, origin: [18.5, 12], solved: { d: TWO } },
    qdot: { d: circle(18.5, 18, 0.4), fill: 1, origin: [18.5, 18], solved: { opacity: 0, scale: 0.2 } },
  },
  timing: {
    q: { span: 0.75, ease: 'outBack', pop: 0.25 },
    qdot: { span: 0.35 },
  },
  transitions: {
    'solved>unsolved': { qdot: { delay: 0.4, span: 0.6, ease: 'outBack' } },
  },
}));
