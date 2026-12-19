/** @mc-source  Water Filter: dirty ↔ clean — dots in the upper chamber pass through the filter and vanish, and clear water collects below. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

const DOTS = [[7.5, 8.5], [10.5, 5.5], [13.5, 8.5], [16.5, 5.8]];
const dots = {};
const dotIn = {};
const dotOut = {};
DOTS.forEach(([x, y], i) => {
  dots[`p${i}`] = { d: circle(x, y, 0.4), fill: 1, clean: { y: 8, opacity: 0 } };
  dotIn[`p${i}`] = { delay: i * 0.12, span: 0.6, ease: 'in' };
  dotOut[`p${i}`] = { delay: 0.2 + i * 0.1, span: 0.5, ease: 'out' };
});
const POOL = 'M 7 17.5 Q 9.5 16.3 12 17.5 T 17 17.5';

export default registerMorpCon(defineMorpCon({
  name: 'water-filter',
  title: 'Water Filter',
  category: 'ecology',
  tier: 'paid',
  tags: ['water', 'filter', 'purify', 'clean', 'drinking'],
  states: ['dirty', 'clean'],
  duration: 700,
  parts: {
    body: { d: rect(4.5, 2.5, 15, 19, 2.5) },
    mesh: { d: poly([4.5, 12], [7, 10.5], [9.5, 12], [12, 10.5], [14.5, 12], [17, 10.5], [19.5, 12]) },
    ...dots,
    pool: { d: POOL, draw: 0, opacity: 0, clean: { draw: 1, opacity: 1 } },
  },
  transitions: {
    'dirty>clean': { ...dotIn, pool: { delay: 0.45, span: 0.55, ease: 'out' } },
    'clean>dirty': { pool: { span: 0.4 }, ...dotOut },
  },
}));
