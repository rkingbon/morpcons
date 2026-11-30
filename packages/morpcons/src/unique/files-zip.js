/** @mc-source  Files → Zipped — the back page slides into the front one, which widens into an archive while its text lines snap into zipper teeth. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

// Page with a folded top-right corner (closed outline, 6 points from the top-left).
const page = (x0, y0, x1, y1, fold = 4) => blob([
  [x0, y0, 0.3], [x1 - fold, y0, 0], [x1, y0 + fold, 0], [x1, y1, 0.3], [x0, y1, 0.3], [x0, (y0 + y1) / 2, 0],
]);
// Fold crease: the little corner triangle.
const crease = (x1, y0, fold = 4) => blob([[x1 - fold, y0, 0], [x1 - fold, y0 + fold, 0.3], [x1, y0 + fold, 0]], { closed: false });

const tooth = (x1, x2, y) => line(x1, y, x2, y);

export default registerMorpCon(defineMorpCon({
  name: 'files-zip',
  title: 'Files to Zip',
  category: 'tech',
  tier: 'paid',
  tags: ['files', 'zip', 'archive', 'compress', 'documents', 'bundle', 'pack', 'download', 'export'],
  states: ['files', 'zipped'],
  duration: 660,
  parts: {
    back: { d: blob([[4, 17.5, 0], [4, 2.5, 0.4], [14, 2.5, 0]], { closed: false }), zipped: { d: blob([[5, 12, 0], [5, 3, 0.4], [10, 3, 0]], { closed: false }), opacity: 0 } },
    front: { d: page(8, 6, 19.5, 21), zipped: { d: page(5, 3, 19, 21) } },
    fold: { d: crease(19.5, 6), zipped: { d: crease(19, 3) } },
    // Text lines → the first three zipper teeth; the fourth tooth and the pull arrive after.
    t0: { d: tooth(11, 16, 12), zipped: { d: tooth(10.6, 12, 6) } },
    t1: { d: tooth(11, 16, 15), zipped: { d: tooth(12, 13.4, 8) } },
    t2: { d: tooth(11, 14, 18), zipped: { d: tooth(10.6, 12, 10) } },
    t3: { d: tooth(12, 13.4, 12), scale: 0, origin: [12.7, 12], zipped: { scale: 1 } },
    pull: { d: rect(10.2, 14.2, 3.6, 4.4, 1.2), origin: [12, 14], scale: 0, zipped: { scale: 1 } },
  },
  transitions: {
    'files>zipped': {
      back: { span: 0.45, ease: 'in' },
      front: { delay: 0.2, span: 0.65, ease: 'outBack' },
      fold: { delay: 0.2, span: 0.65, ease: 'outBack' },
      t0: { delay: 0.3, span: 0.5 },
      t1: { delay: 0.35, span: 0.5 },
      t2: { delay: 0.4, span: 0.5 },
      t3: { delay: 0.6, span: 0.3, ease: 'outBack' },
      pull: { delay: 0.65, span: 0.35, ease: 'outBack', hop: 1.2 },
    },
    'zipped>files': {
      pull: { span: 0.25 },
      t3: { span: 0.25 },
      front: { delay: 0.1, span: 0.65, ease: 'inOut' },
      fold: { delay: 0.1, span: 0.65, ease: 'inOut' },
      t0: { delay: 0.15, span: 0.6 },
      t1: { delay: 0.2, span: 0.6 },
      t2: { delay: 0.25, span: 0.6 },
      back: { delay: 0.45, span: 0.55, ease: 'out' },
    },
  },
}));
