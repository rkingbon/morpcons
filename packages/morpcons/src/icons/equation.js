/** @mc-source  Equation: unsolved ↔ solved — the question mark after the big equals sign wobbles, then morphs into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const Q = 'M 13 7.5 C 13 2.8 20.5 2.8 20.5 7.5 C 20.5 11 16.8 11.2 16.8 14.6 L 16.8 15';
// check: two straight cubic legs + a short tail, same commands as the question mark
const CHECK = 'M 11.5 12.5 C 12.7 13.8 14 15.2 15.3 16.6 C 16.8 13.8 18.3 11 19.8 8.2 L 21 6';

export default registerMorpCon(defineMorpCon({
  name: 'equation',
  title: 'Equation',
  category: 'math',
  tier: 'paid',
  tags: ['equation', 'solve', 'algebra', 'answer', 'balance'],
  states: ['unsolved', 'solved'],
  duration: 680,
  parts: {
    eq1: { d: line(3, 9.5, 9.5, 9.5) },
    eq2: { d: line(3, 14.5, 9.5, 14.5) },
    q: { d: Q, origin: [16.8, 12], solved: { d: CHECK } },
    qdot: { d: circle(16.8, 19.5, 0.5), fill: 1, origin: [16.8, 19.5], solved: { opacity: 0, scale: 0.2 } },
  },
  timing: {
    q: { delay: 0.1, span: 0.9, ease: 'outBack', wiggle: 18 },
    qdot: { span: 0.35 },
  },
  transitions: {
    'solved>unsolved': { q: { delay: 0, span: 0.8, ease: 'inOut', wiggle: 0 }, qdot: { delay: 0.45, span: 0.55, ease: 'outBack' } },
  },
}));
