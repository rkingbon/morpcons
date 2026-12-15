/** @mc-source  Factorial: idle ↔ expanded — the n gives way to three bars stepping down in height while the exclamation mark bounces. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const bar = (x, top) => ({ d: line(x, 19.5, x, 19.4), opacity: 0, expanded: { d: line(x, 19.5, x, top), opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'factorial',
  title: 'Factorial',
  category: 'math',
  tier: 'paid',
  tags: ['factorial', 'permutations', 'exclamation', 'combinatorics', 'n!'],
  states: ['idle', 'expanded'],
  duration: 680,
  parts: {
    n: {
      d: 'M 5.5 19.5 L 5.5 10.5 M 5.5 13.5 C 5.5 9.5 12 9.5 12 13.5 L 12 19.5',
      origin: [9, 19.5],
      expanded: { opacity: 0, scale: 0.4 },
    },
    b1: bar(4, 7),
    b2: bar(8.5, 11),
    b3: bar(13, 15),
    stem: { d: line(18.5, 4, 18.5, 14.5), origin: [18.5, 20] },
    dot: { d: circle(18.5, 19.5, 0.5), fill: 1, origin: [18.5, 20] },
  },
  timing: {
    n: { span: 0.4, ease: 'in' },
    b1: { delay: 0.2, span: 0.55, ease: 'outBack' },
    b2: { delay: 0.3, span: 0.55, ease: 'outBack' },
    b3: { delay: 0.4, span: 0.55, ease: 'outBack' },
    stem: { span: 0.7, hop: 3 },
    dot: { delay: 0.05, span: 0.7, hop: 2 },
  },
  transitions: {
    'expanded>idle': {
      b1: { delay: 0.2, span: 0.4, ease: 'in' }, b2: { delay: 0.1, span: 0.4, ease: 'in' }, b3: { delay: 0, span: 0.4, ease: 'in' },
      n: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
  },
}));
