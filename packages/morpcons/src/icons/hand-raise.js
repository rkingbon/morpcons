/** @mc-source  Hand down ↔ raised — the relaxed hand straightens up and gives a little wave. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const O = [12, 22];
const DOWN = { rotate: -24, y: 1.5, x: -0.5 };

export default registerMorpCon(defineMorpCon({
  name: 'hand-raise',
  title: 'Raise Hand',
  category: 'social',
  tier: 'paid',
  tags: ['hand', 'raise hand', 'wave', 'question', 'hello', 'raised', 'meeting', 'attention'],
  states: ['down', 'raised'],
  duration: 640,
  parts: {
    f1: { d: 'M 18 11 L 18 6 A 2 2 0 0 0 16 4 A 2 2 0 0 0 14 6', origin: O, ...DOWN, raised: { rotate: 0, y: 0, x: 0 } },
    f2: { d: 'M 14 10 L 14 4 A 2 2 0 0 0 12 2 A 2 2 0 0 0 10 4 L 10 6', origin: O, ...DOWN, raised: { rotate: 0, y: 0, x: 0 } },
    f3: { d: 'M 10 10.5 L 10 6 A 2 2 0 0 0 8 4 A 2 2 0 0 0 6 6 L 6 14', origin: O, ...DOWN, raised: { rotate: 0, y: 0, x: 0 } },
    palm: {
      d: 'M 18 8 A 2 2 0 0 1 22 8 L 22 14 A 8 8 0 0 1 14 22 L 12 22 C 9.2 22 7.5 21.1 6 19.7 L 2.4 16.1 A 2 2 0 0 1 5.2 13.2 L 7 15',
      origin: O,
      ...DOWN,
      raised: { rotate: 0, y: 0, x: 0 },
    },
    // two motion ticks beside the fingers while raised
    w1: { d: line(3.2, 7.5, 2.2, 6), draw: 0, raised: { draw: 1 } },
    w2: { d: line(3.6, 3.6, 2.6, 2.4), draw: 0, opacity: 0, raised: { draw: 0 } },
  },
  timing: {
    f1: { ease: 'outBack', wiggle: 9 },
    f2: { ease: 'outBack', wiggle: 9 },
    f3: { ease: 'outBack', wiggle: 9 },
    palm: { ease: 'outBack', wiggle: 9 },
    w1: { delay: 0.55, span: 0.45, ease: 'out' },
  },
  transitions: {
    'raised>down': {
      f1: { ease: 'inOut' }, f2: { ease: 'inOut' }, f3: { ease: 'inOut' }, palm: { ease: 'inOut' },
      w1: { delay: 0, span: 0.3 },
    },
  },
}));
