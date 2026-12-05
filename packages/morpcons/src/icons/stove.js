/** @mc-source  Stove: off ↔ on — the four burners light up one after another, each flame core popping in at its centre. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const B = [[8, 8], [16, 8], [16, 16], [8, 16]];
const burner = ([x, y]) => ({ d: circle(x, y, 2.6), origin: [x, y] });
const flame = ([x, y]) => ({ d: circle(x, y, 0.3), origin: [x, y], fill: 1, scale: 0, opacity: 0, on: { scale: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'stove',
  title: 'Stove',
  category: 'household',
  tier: 'paid',
  tags: ['stove', 'cooktop', 'hob', 'burner', 'kitchen'],
  states: ['off', 'on'],
  duration: 640,
  parts: {
    top: { d: rect(3, 3, 18, 18, 2.5) },
    b0: burner(B[0]), b1: burner(B[1]), b2: burner(B[2]), b3: burner(B[3]),
    f0: flame(B[0]), f1: flame(B[1]), f2: flame(B[2]), f3: flame(B[3]),
  },
  transitions: {
    'off>on': {
      f0: { span: 0.45, ease: 'outBack' }, b0: { span: 0.45, pop: 0.12 },
      f1: { delay: 0.18, span: 0.45, ease: 'outBack' }, b1: { delay: 0.18, span: 0.45, pop: 0.12 },
      f2: { delay: 0.36, span: 0.45, ease: 'outBack' }, b2: { delay: 0.36, span: 0.45, pop: 0.12 },
      f3: { delay: 0.54, span: 0.45, ease: 'outBack' }, b3: { delay: 0.54, span: 0.45, pop: 0.12 },
    },
    'on>off': {
      f3: { span: 0.4 }, f2: { delay: 0.1, span: 0.4 }, f1: { delay: 0.2, span: 0.4 }, f0: { delay: 0.3, span: 0.4 },
    },
  },
}));
