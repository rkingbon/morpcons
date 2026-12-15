/** @mc-source  Atlas: closed ↔ open — the book opens and a folded map spreads across both pages. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

// Ten outline points: top edge (left → spine → right), then the bottom edge back. k = 0 is a corner.
const closed = [[6, 3, 0], [9, 3, 0], [12, 3, 0], [15, 3, 0], [18, 3, 0], [18, 21, 0], [15, 21, 0], [12, 21, 0], [9, 21, 0], [6, 21, 0]];
const open = [[3, 5.2, 0], [7.5, 4.4, 1], [12, 6, 0], [16.5, 4.4, 1], [21, 5.2, 0], [21, 18.8, 0], [16.5, 18, 1], [12, 19.6, 0], [7.5, 18, 1], [3, 18.8, 0]];

export default registerMorpCon(defineMorpCon({
  name: 'atlas',
  title: 'Atlas',
  category: 'maps',
  tier: 'paid',
  tags: ['atlas', 'book', 'maps', 'world', 'geography'],
  states: ['closed', 'open'],
  duration: 650,
  parts: {
    book: { d: blob(closed), open: { d: blob(open) } },
    spine: { d: line(9, 3, 9, 21), open: { d: line(12, 6, 12, 19.6) } },
    globe: { d: circle(13.5, 10, 2.6), origin: [13.5, 10], open: { opacity: 0, scale: 0.3 } },
    road: { d: blob([[5.5, 14.5], [8.5, 10.5], [12, 12.5], [15.5, 9.5], [18.5, 11.5]], { closed: false }), draw: 0, open: { draw: 1 } },
  },
  transitions: {
    'closed>open': {
      globe: { span: 0.3 },
      book: { span: 0.6, ease: 'outBack' }, spine: { span: 0.6, ease: 'outBack' },
      road: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'open>closed': {
      road: { span: 0.3 },
      book: { delay: 0.25, span: 0.6 }, spine: { delay: 0.25, span: 0.6 },
      globe: { delay: 0.7, span: 0.3 },
    },
  },
}));
