/** @mc-source  Triangle: up ↔ down — the triangle flips vertically, its apex swinging through the base from top to bottom. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'triangle',
  title: 'Triangle',
  category: 'geometry',
  tier: 'free',
  tags: ['triangle', 'shape', 'delta', 'tri', 'pyramid'],
  states: ['up', 'down'],
  duration: 560,
  parts: {
    tri: {
      d: polygon([12, 4], [21, 19.5], [3, 19.5]),
      down: { d: polygon([12, 20], [21, 4.5], [3, 4.5]) },
    },
  },
  timing: {
    tri: { span: 1, ease: 'inOut', pop: 0.05 },
  },
}));
