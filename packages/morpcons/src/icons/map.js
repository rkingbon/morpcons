/** @mc-source  Map folded ↔ open — the accordion folds pull apart and flatten into a wide map. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

// Outline through the four fold columns: zig-zag top edge, straight sides, zig-zag bottom edge.
const sheet = ([a, b, c, d], hi, lo, h) =>
  polygon([a, lo], [b, hi], [c, lo], [d, hi], [d, hi + h], [c, lo + h], [b, hi + h], [a, lo + h]);

export default registerMorpCon(defineMorpCon({
  name: 'map',
  title: 'Map',
  category: 'navigation',
  tier: 'paid',
  tags: ['map', 'folded map', 'directions', 'atlas', 'travel', 'unfold', 'open', 'explore'],
  states: ['folded', 'open'],
  duration: 560,
  parts: {
    sheet: { d: sheet([6, 10, 14, 18], 3, 7, 14), open: { d: sheet([3, 9, 15, 21], 4, 6, 14) } },
    fold1: { d: line(10, 3, 10, 17), open: { d: line(9, 4, 9, 18) } },
    fold2: { d: line(14, 7, 14, 21), open: { d: line(15, 6, 15, 20) } },
  },
  timing: {
    sheet: { ease: 'outBack' },
    fold1: { ease: 'outBack' },
    fold2: { ease: 'outBack' },
  },
}));
