/** @mc-source  Counter: idle ↔ incremented — the plus floats up and away while the digit box flips its 1 over to a 2. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const O = [8.5, 14];

export default registerMorpCon(defineMorpCon({
  name: 'counter',
  title: 'Counter',
  category: 'math',
  tier: 'paid',
  tags: ['counter', 'increment', 'plus one', 'count', 'tally'],
  states: ['idle', 'incremented'],
  duration: 640,
  parts: {
    box: { d: rect(2.5, 7, 12, 14, 2.5), origin: O, incremented: { scale: 1.04 } },
    one: { d: poly([6.8, 11.5], [9, 10], [9, 18]), origin: O, incremented: { opacity: 0, scale: 0.3, y: -2 } },
    two: { d: 'M 6 12 C 6.2 9.6 11 9.5 11 12 C 11 13.8 7.8 15.2 6 18 L 11.2 18', origin: O, opacity: 0, scale: 0.3, y: 2, incremented: { opacity: 1, scale: 1, y: 0 } },
    plusH: { d: line(16, 7, 21, 7), origin: [18.5, 7], incremented: { y: -4, opacity: 0, scale: 0.6 } },
    plusV: { d: line(18.5, 4.5, 18.5, 9.5), origin: [18.5, 7], incremented: { y: -4, opacity: 0, scale: 0.6 } },
  },
  timing: {
    plusH: { span: 0.55, ease: 'out' },
    plusV: { span: 0.55, ease: 'out' },
    one: { delay: 0.2, span: 0.4, ease: 'in' },
    two: { delay: 0.45, span: 0.55, ease: 'outBack' },
    box: { delay: 0.2, span: 0.8, ease: 'spring', pop: 0.06 },
  },
  transitions: {
    'incremented>idle': { two: { delay: 0, span: 0.4, ease: 'in' }, one: { delay: 0.3, span: 0.55, ease: 'outBack' }, plusH: { delay: 0.45, span: 0.55, ease: 'outBack' }, plusV: { delay: 0.45, span: 0.55, ease: 'outBack' } },
  },
}));
