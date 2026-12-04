/** @mc-source  Jersey: plain ↔ numbered — the shirt sways on its shoulders while a number 7 draws onto the front. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const O = [12, 3.5];

export default registerMorpCon(defineMorpCon({
  name: 'jersey',
  title: 'Jersey',
  category: 'fitness',
  tier: 'paid',
  tags: ['jersey', 'shirt', 'team', 'uniform', 'player'],
  states: ['plain', 'numbered'],
  duration: 620,
  parts: {
    shirt: { d: 'M 8.5 3.5 C 9.5 5.5 14.5 5.5 15.5 3.5 L 21 6.5 L 19 11 L 17 10 L 17 20.5 L 7 20.5 L 7 10 L 5 11 L 3 6.5 Z', origin: O },
    number: { d: poly([10, 10.5], [14, 10.5], [11.5, 17]), origin: O, draw: 0, numbered: { draw: 1 } },
  },
  transitions: {
    'plain>numbered': {
      shirt: { wiggle: 5 },
      number: { delay: 0.3, span: 0.7, ease: 'out', wiggle: 5 },
    },
    'numbered>plain': { number: { span: 0.5 } },
  },
}));
