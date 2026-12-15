/** @mc-source  Parallelogram: rectangle ↔ slanted — the top edge slides right while the base slips left, shearing the bar into a slanted shape. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'parallelogram',
  title: 'Parallelogram',
  category: 'geometry',
  tier: 'paid',
  tags: ['parallelogram', 'skew', 'shear', 'slant', 'shape'],
  states: ['rectangle', 'slanted'],
  duration: 560,
  parts: {
    shape: {
      d: polygon([4, 7], [20, 7], [20, 17], [4, 17]),
      slanted: { d: polygon([8, 7], [21.5, 7], [16, 17], [2.5, 17]) },
    },
  },
  timing: {
    shape: { span: 1, ease: 'outBack' },
  },
}));
