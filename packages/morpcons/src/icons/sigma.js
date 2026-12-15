/** @mc-source  Sum: idle ↔ summed — the sigma's zigzag strokes tuck upward and a small total bar draws in below. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'sigma',
  title: 'Sum',
  category: 'math',
  tier: 'free',
  tags: ['sigma', 'sum', 'total', 'autosum', 'series'],
  states: ['idle', 'summed'],
  duration: 640,
  parts: {
    sigma: {
      d: poly([18, 7], [18, 4], [6, 4], [12.5, 12], [6, 20], [18, 20], [18, 17]),
      summed: { d: poly([17, 5], [17, 3], [7, 3], [12, 9], [7, 15], [17, 15], [17, 13]) },
    },
    total: { d: line(6, 20.5, 18, 20.5), draw: 0, summed: { draw: 1 } },
  },
  timing: {
    sigma: { span: 0.6, ease: 'outBack' },
    total: { delay: 0.4, span: 0.6, ease: 'out' },
  },
  transitions: {
    'summed>idle': { total: { delay: 0, span: 0.4 }, sigma: { delay: 0.2, span: 0.8 } },
  },
}));
