/** @mc-source  Random Number: idle ↔ generated — the question mark in the box spins fast and settles into a 7. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const Q = 'M 9 9.5 C 9 5.8 15 5.8 15 9.2 C 15 11.4 12 11.8 12 14.5';
const SEVEN = 'M 8.5 7.5 C 11 7.5 13 7.5 15.5 7.5 C 14 10.5 12.4 13.5 11 17.5';

export default registerMorpCon(defineMorpCon({
  name: 'random-number',
  title: 'Random Number',
  category: 'math',
  tier: 'paid',
  tags: ['random', 'generate', 'number', 'chance', 'lottery'],
  states: ['idle', 'generated'],
  duration: 820,
  parts: {
    box: { d: rect(3, 3, 18, 18, 4), origin: [12, 12] },
    glyph: { d: Q, origin: [12, 12], generated: { d: SEVEN, rotate: 720 } },
    dot: { d: circle(12, 17.8, 0.4), fill: 1, origin: [12, 12], generated: { opacity: 0, scale: 0.2, rotate: 720 } },
  },
  timing: {
    glyph: { span: 1, ease: 'out' },
    dot: { span: 0.45, ease: 'out' },
    box: { span: 1, ease: 'out', wiggle: 8 },
  },
}));
