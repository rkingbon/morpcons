/** @mc-source  Podium: empty ↔ first — a star rises out of the tallest block, fills and settles on top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polar, polygon } from '../shapes.js';

const star = (cx, cy, R, r) => polygon(...Array.from({ length: 10 }, (_, i) => polar(cx, cy, i % 2 ? r : R, -90 + i * 36)));
const C = [12, 5.4];

export default registerMorpCon(defineMorpCon({
  name: 'podium',
  title: 'Podium',
  category: 'fitness',
  tier: 'paid',
  tags: ['podium', 'winner', 'rank', 'first', 'ceremony'],
  states: ['empty', 'first'],
  duration: 600,
  parts: {
    blocks: { d: polygon([2.5, 21], [2.5, 14.5], [8.5, 14.5], [8.5, 10.5], [15.5, 10.5], [15.5, 16.5], [21.5, 16.5], [21.5, 21]) },
    star: { d: star(C[0], C[1], 3.3, 1.45), origin: C, y: 6, scale: 0.2, opacity: 0, first: { y: 0, scale: 1, opacity: 1, fill: 1 } },
  },
  transitions: {
    'empty>first': { star: { ease: 'outBack' }, blocks: { delay: 0.55, span: 0.45, pop: 0.04 } },
    'first>empty': { star: { span: 0.7, ease: 'in' } },
  },
}));
