/** @mc-source  Skew: straight ↔ skewed — the top edge slides along the arrow and the box leans into a parallelogram. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'skew',
  title: 'Skew',
  category: 'creative',
  tier: 'paid',
  tags: ['skew', 'slant', 'shear', 'distort'],
  states: ['straight', 'skewed'],
  duration: 520,
  parts: {
    shape: {
      d: polygon([5, 8], [19, 8], [19, 20], [5, 20]),
      skewed: { d: polygon([8.5, 8], [21, 8], [15.5, 20], [3, 20]) },
    },
    arrow: { d: line(6, 4, 15, 4), skewed: { d: line(9, 4, 18, 4) } },
    head: { d: poly([13, 2], [15, 4], [13, 6]), skewed: { d: poly([16, 2], [18, 4], [16, 6]) } },
  },
  timing: {
    arrow: { span: 0.7, ease: 'out' },
    head: { span: 0.7, ease: 'out' },
    shape: { delay: 0.1, span: 0.9, ease: 'outBack' },
  },
}));
