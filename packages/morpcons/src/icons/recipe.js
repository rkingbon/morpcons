/** @mc-source  Recipe: closed ↔ open — the cookbook opens, a spoon appears on the right page and method lines write in on the left. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts, line } from '../shapes.js';

const sh = (pts) => blob(pts.map(([x, y], i) => [x, y, i === 1 || i === 4 ? 1 : 0.25]));
const closed = [[5, 3], [12, 3], [19, 3], [19, 21], [12, 21], [5, 21]];
const leftPage = [[12, 6.5], [7.5, 3.5], [2, 3.5], [2, 18], [7.5, 18], [12, 20.5]];
const rightPage = [[12, 6.5], [16.5, 3.5], [22, 3.5], [22, 18], [16.5, 18], [12, 20.5]];

export default registerMorpCon(defineMorpCon({
  name: 'recipe',
  title: 'Recipe',
  category: 'food',
  tier: 'paid',
  tags: ['recipe', 'cookbook', 'cooking', 'instructions', 'meal'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    pages: { d: sh(closed), open: { d: sh(rightPage) } },
    cover: { d: sh(closed), open: { d: sh(leftPage) } },
    spine: { d: line(8.5, 3, 8.5, 21), closed: { draw: 1 }, open: { d: line(12, 6.5, 12, 20.5), draw: 0, opacity: 0 } },
    bowl: { d: blob(ellipsePts(17, 8.5, 1.5, 2.2, 8)), scale: 0, origin: [17, 8.5], open: { scale: 1 } },
    stem: { d: line(17, 11.5, 17, 15.5), draw: 0, open: { draw: 1 } },
    t1: { d: line(5, 8.5, 9.5, 8.5), draw: 0, open: { draw: 1 } },
    t2: { d: line(5, 12, 9.5, 12), draw: 0, open: { draw: 1 } },
  },
  transitions: {
    'closed>open': {
      spine: { span: 0.35 },
      cover: { span: 1, ease: 'inOut' },
      pages: { delay: 0.1, span: 0.9, ease: 'outBack' },
      bowl: { delay: 0.55, span: 0.45, ease: 'outBack' },
      stem: { delay: 0.6, span: 0.4, ease: 'out' },
      t1: { delay: 0.6, span: 0.4, ease: 'out' },
      t2: { delay: 0.72, span: 0.28, ease: 'out' },
    },
    'open>closed': {
      t1: { span: 0.25 },
      t2: { span: 0.25 },
      pages: { span: 0.8, ease: 'inOut' },
      cover: { delay: 0.1, span: 0.9, ease: 'inOut' },
      bowl: { span: 0.3 },
      stem: { span: 0.3 },
      spine: { delay: 0.6, span: 0.4 },
    },
  },
}));
