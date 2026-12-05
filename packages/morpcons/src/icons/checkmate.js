/** @mc-source  Checkmate: check ↔ mate — the king wobbles, then topples onto its side; it rises back up for check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const O = [12, 11.5];
const fall = { rotate: 90, y: 3.5 };

export default registerMorpCon(defineMorpCon({
  name: 'checkmate',
  title: 'Checkmate',
  category: 'games',
  tier: 'paid',
  tags: ['checkmate', 'chess', 'king', 'win', 'defeat'],
  states: ['check', 'mate'],
  duration: 640,
  parts: {
    body: { d: polygon([7, 21], [17, 21], [17, 18.5], [15, 17], [14.5, 11], [16, 8.5], [8, 8.5], [9.5, 11], [9, 17], [7, 18.5]), origin: O, mate: fall },
    crossV: { d: line(12, 2.5, 12, 6.5), origin: O, mate: fall },
    crossH: { d: line(10, 4.3, 14, 4.3), origin: O, mate: fall },
  },
  transitions: {
    'check>mate': Object.fromEntries(['body', 'crossV', 'crossH'].map((k) => [k, { delay: 0.25, span: 0.75, ease: 'in', wiggle: 2 }])),
    'mate>check': Object.fromEntries(['body', 'crossV', 'crossH'].map((k) => [k, { span: 1, ease: 'outBack' }])),
  },
}));
