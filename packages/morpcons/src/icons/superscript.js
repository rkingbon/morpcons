/** @mc-source  Superscript: off ↔ on — a small 2 sitting on the baseline beside a low x rises up to its upper right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const TWO = 'M 15 15.6 C 15 13.4 19.6 13.4 19.6 15.6 C 19.6 17.4 16.6 18.3 15 20 H 19.6';

export default registerMorpCon(defineMorpCon({
  name: 'superscript',
  title: 'Superscript',
  category: 'text',
  tier: 'paid',
  tags: ['superscript', 'exponent', 'power', 'raised', 'format', 'math'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    xa: { d: line(4, 10, 12, 20) },
    xb: { d: line(12, 10, 4, 20) },
    two: { d: TWO, origin: [17.3, 17], on: { y: -10, scale: 0.9 } },
  },
  timing: { two: { ease: 'outBack', pop: 0.1 } },
  transitions: { 'on>off': { two: { ease: 'inOut', pop: 0 } } },
}));
