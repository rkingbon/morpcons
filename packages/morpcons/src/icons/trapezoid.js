/** @mc-source  Trapezoid: rectangle ↔ trapezoid — the top edge pulls inward and the base widens, slanting both sides into a trapezoid. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'trapezoid',
  title: 'Trapezoid',
  category: 'geometry',
  tier: 'paid',
  tags: ['trapezoid', 'trapezium', 'quad', 'shape', 'perspective'],
  states: ['rectangle', 'trapezoid'],
  duration: 560,
  parts: {
    shape: {
      d: polygon([5, 5], [19, 5], [19, 19], [5, 19]),
      trapezoid: { d: polygon([8, 6], [16, 6], [21.5, 18.5], [2.5, 18.5]) },
    },
  },
  timing: {
    shape: { span: 1, ease: 'outBack' },
  },
}));
