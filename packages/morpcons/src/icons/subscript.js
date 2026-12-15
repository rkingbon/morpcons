/** @mc-source  Subscript: off ↔ on — a small 2 sitting on the baseline beside a raised x drops down to its lower right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const TWO = 'M 15 9.6 C 15 7.4 19.6 7.4 19.6 9.6 C 19.6 11.4 16.6 12.3 15 14 H 19.6';

export default registerMorpCon(defineMorpCon({
  name: 'subscript',
  title: 'Subscript',
  category: 'text',
  tier: 'paid',
  tags: ['subscript', 'chemical', 'index', 'lowered', 'format', 'text'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    xa: { d: line(4, 4, 12, 14) },
    xb: { d: line(12, 4, 4, 14) },
    two: { d: TWO, origin: [17.3, 11], on: { y: 7.5, scale: 0.9 } },
  },
  timing: { two: { ease: 'outBack', pop: 0.1 } },
  transitions: { 'on>off': { two: { ease: 'inOut', pop: 0 } } },
}));
