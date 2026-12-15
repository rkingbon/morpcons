/** @mc-source  Underline: off ↔ on — the U stays put while a solid baseline draws in beneath it from left to right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'underline',
  title: 'Underline',
  category: 'text',
  tier: 'free',
  tags: ['underline', 'format', 'text', 'u', 'emphasis', 'line'],
  states: ['off', 'on'],
  duration: 480,
  parts: {
    u: { d: 'M 6 4 V 10 A 6 6 0 0 0 18 10 V 4', origin: [12, 10] },
    ghost: { d: line(4, 20, 20, 20), opacity: 0.3, on: { opacity: 0 } },
    base: { d: line(4, 20, 20, 20), draw: 0, on: { draw: 1 } },
  },
  transitions: {
    'off>on': { base: { ease: 'out' }, u: { delay: 0.5, span: 0.5, pop: 0.06 }, ghost: { delay: 0.6, span: 0.4 } },
    'on>off': { base: { ease: 'in', span: 0.7 } },
  },
}));
