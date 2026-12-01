/** @mc-source  Book: closed ↔ open — the cover swings over the spine into the left page while the pages fan out to the right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// Six points per outline: spine-top, top-middle, outer-top, outer-bottom, bottom-middle, spine-bottom.
// The middle points are smooth so the open pages curve into the spine; corners stay softly sharp.
const sh = (pts) => blob(pts.map(([x, y], i) => [x, y, i === 1 || i === 4 ? 1 : 0.25]));
const closed = [[5, 3], [12, 3], [19, 3], [19, 21], [12, 21], [5, 21]];
const leftPage = [[12, 6.5], [7.5, 3.5], [2, 3.5], [2, 18], [7.5, 18], [12, 20.5]];
const rightPage = [[12, 6.5], [16.5, 3.5], [22, 3.5], [22, 18], [16.5, 18], [12, 20.5]];

export default registerMorpCon(defineMorpCon({
  name: 'book',
  title: 'Book',
  category: 'learning',
  tier: 'free',
  tags: ['book', 'read', 'reading', 'library', 'novel'],
  states: ['closed', 'open'],
  duration: 560,
  parts: {
    pages: { d: sh(closed), open: { d: sh(rightPage) } },
    cover: { d: sh(closed), open: { d: sh(leftPage) } },
    spine: { d: line(8.5, 3, 8.5, 21), closed: { draw: 1 }, open: { d: line(12, 6.5, 12, 20.5), draw: 0, opacity: 0 } },
  },
  transitions: {
    'closed>open': {
      spine: { span: 0.35 },
      cover: { span: 1, ease: 'inOut' },
      pages: { delay: 0.1, span: 0.9, ease: 'outBack' },
    },
    'open>closed': {
      pages: { span: 0.8, ease: 'inOut' },
      cover: { delay: 0.1, span: 0.9, ease: 'inOut' },
      spine: { delay: 0.6, span: 0.4 },
    },
  },
}));
