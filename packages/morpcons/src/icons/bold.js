/** @mc-source  Bold: off ↔ on — an inner stroke traces inside the B so its strokes thicken outward, then the letter settles with a small press. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const OUTER = 'M 6 12 H 15 A 4 4 0 0 1 15 20 H 7 A 1 1 0 0 1 6 19 V 5 A 1 1 0 0 1 7 4 H 14 A 4 4 0 0 1 14 12';
const INNER_TOP = 'M 8 6 H 14 A 2 2 0 0 1 14 10 H 8 Z';
const INNER_BOT = 'M 8 14 H 15 A 2 2 0 0 1 15 18 H 8 Z';
const O = [12, 12];

export default registerMorpCon(defineMorpCon({
  name: 'bold',
  title: 'Bold',
  category: 'text',
  tier: 'free',
  tags: ['bold', 'strong', 'format', 'weight', 'text', 'b'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    outer: { d: OUTER, origin: O },
    top: { d: INNER_TOP, origin: O, draw: 0, on: { draw: 1 } },
    bot: { d: INNER_BOT, origin: O, draw: 0, on: { draw: 1 } },
  },
  transitions: {
    'off>on': {
      top: { span: 0.6, ease: 'out', pop: -0.08 },
      bot: { delay: 0.12, span: 0.6, ease: 'out', pop: -0.08 },
      outer: { delay: 0.45, span: 0.55, pop: -0.08 },
    },
    'on>off': { top: { span: 0.5 }, bot: { span: 0.5 } },
  },
}));
