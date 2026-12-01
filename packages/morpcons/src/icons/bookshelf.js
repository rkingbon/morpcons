/** @mc-source  Bookshelf: sparse ↔ full — the leaning book stands up and a new spine slides in from the right to lean in its place. */
import { blob, line } from '../shapes.js';
import { defineMorpCon, registerMorpCon } from '../core.js';

// A book of width w and height h standing on the shelf with its bottom-left corner at x,
// tilted `deg` degrees to the left (0 = upright). Four softened corners.
const SHELF = 20.5;
const book = (x, w, h, deg = 0) => {
  const t = (deg * Math.PI) / 180;
  const up = [-Math.sin(t), -Math.cos(t)];
  const rt = [Math.cos(t), -Math.sin(t)];
  const bl = [x, SHELF];
  const br = [x + w * rt[0], SHELF + w * rt[1]];
  const tr = [br[0] + h * up[0], br[1] + h * up[1]];
  const tl = [x + h * up[0], SHELF + h * up[1]];
  return blob([tl, tr, br, bl].map(([a, b]) => [a, b, 0.3]));
};

export default registerMorpCon(defineMorpCon({
  name: 'bookshelf',
  title: 'Bookshelf',
  category: 'learning',
  tier: 'paid',
  tags: ['bookshelf', 'library', 'books', 'collection', 'reading list'],
  states: ['sparse', 'full'],
  duration: 600,
  parts: {
    shelf: { d: line(2, SHELF, 22, SHELF) },
    b1: { d: book(3, 3.5, 15) },
    b2: { d: book(11.6, 3.5, 13, 14), full: { d: book(9, 3.5, 13) } },
    b3: { d: book(22, 3.5, 12, 14), opacity: 0, full: { d: book(16.8, 3.5, 12, 14), opacity: 1 } },
  },
  transitions: {
    'sparse>full': {
      b2: { span: 0.55, ease: 'outBack' },
      b3: { delay: 0.3, span: 0.7, ease: 'out' },
      shelf: { delay: 0.75, span: 0.25, pop: 0.02 },
    },
    'full>sparse': {
      b3: { span: 0.55, ease: 'in' },
      b2: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
  },
}));
