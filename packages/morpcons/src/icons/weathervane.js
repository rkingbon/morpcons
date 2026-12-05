/** @mc-source  Weathervane: still ↔ turning — the arrow swings round on its pole, squeezing edge-on, and settles pointing the other way. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

// arrow at height 6.5; dir = 1 points right, -1 points left (mirrored around the pole, so the swap looks like a turn)
const Y = 6.5;
const shaft = (k) => line(12 - 8 * k, Y, 12 + 8 * k, Y);
const head = (k) => poly([12 + 5.2 * k, Y - 2.8], [12 + 8 * k, Y], [12 + 5.2 * k, Y + 2.8]);
const tail = (k) => poly([12 - 8.5 * k, Y - 2.6], [12 - 6 * k, Y], [12 - 8.5 * k, Y + 2.6]);

export default registerMorpCon(defineMorpCon({
  name: 'weathervane',
  title: 'Weathervane',
  category: 'sky',
  tier: 'paid',
  tags: ['weathervane', 'wind', 'direction', 'rooster', 'roof'],
  states: ['still', 'turning'],
  duration: 650,
  parts: {
    pole: { d: line(12, 9, 12, 17) },
    roof: { d: poly([3, 21.5], [7.5, 17], [16.5, 17], [21, 21.5]) },
    ball: { d: circle(12, 9.2, 0.9), fill: 1 },
    shaft: { d: shaft(1), turning: { d: shaft(-1) } },
    head: { d: head(1), turning: { d: head(-1) } },
    tail: { d: tail(1), turning: { d: tail(-1) } },
  },
  timing: { shaft: { ease: 'outBack' }, head: { ease: 'outBack' }, tail: { ease: 'outBack' } },
}));
