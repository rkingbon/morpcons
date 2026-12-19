/** @mc-source  Template: blank ↔ filled — the corner-marked placeholder blocks on the page close up into solid content lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const PAGE = 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z';
const FOLD = 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8';
// a pair of corner brackets on one edge of a placeholder box (dir = +1 top, -1 bottom)
const corners = (y, dir, x0 = 8.5, x1 = 15.5) =>
  `M ${x0} ${y + dir * 1.4} L ${x0} ${y} L ${x0 + 1.6} ${y} M ${x1} ${y + dir * 1.4} L ${x1} ${y} L ${x1 - 1.6} ${y}`;
const solid = (y, x0 = 8.5, x1 = 15.5) => {
  const m = (x0 + x1) / 2;
  return `M ${x0} ${y} L ${x0} ${y} L ${m} ${y} M ${x1} ${y} L ${x1} ${y} L ${m} ${y}`;
};

export default registerMorpCon(defineMorpCon({
  name: 'template',
  title: 'Template',
  category: 'documents',
  tier: 'paid',
  tags: ['template', 'layout', 'boilerplate', 'starter', 'preset'],
  states: ['blank', 'filled'],
  duration: 620,
  parts: {
    page: { d: PAGE },
    fold: { d: FOLD },
    a1: { d: corners(9.5, 1), filled: { d: solid(10) } },
    a2: { d: corners(13, -1), filled: { d: solid(13) } },
    b1: { d: corners(15.5, 1, 8.5, 15.5), filled: { d: solid(16, 8.5, 13) } },
    b2: { d: corners(18, -1, 8.5, 15.5), filled: { d: solid(16, 8.5, 13) } },
  },
  timing: {
    a1: { span: 0.6, ease: 'outBack' }, a2: { delay: 0.1, span: 0.6, ease: 'outBack' },
    b1: { delay: 0.25, span: 0.6, ease: 'outBack' }, b2: { delay: 0.35, span: 0.65, ease: 'outBack' },
  },
}));
