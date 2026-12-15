/** @mc-source  Connector: straight ↔ elbow — a straight diagram link bends at its middle into a right-angle elbow; the head turns to point along the last run. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const A = [4, 19];
const B = [20, 7];
// arrowhead at tip pointing along unit direction (dx, dy)
const head = ([x, y], dx, dy, s = 4) => {
  const bx = x - dx * s, by = y - dy * s;
  return poly([bx + dy * s, by - dx * s], [x, y], [bx - dy * s, by + dx * s]);
};
const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
const ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L;

export default registerMorpCon(defineMorpCon({
  name: 'connector',
  title: 'Connector',
  category: 'pointers',
  tier: 'paid',
  tags: ['connector', 'line', 'diagram', 'flowchart', 'link', 'elbow'],
  states: ['straight', 'elbow'],
  duration: 540,
  parts: {
    start: { d: circle(A[0], A[1], 1), fill: 1 },
    link: {
      d: poly(A, [A[0] + (B[0] - A[0]) / 3, A[1] + (B[1] - A[1]) / 3], [A[0] + (2 * (B[0] - A[0])) / 3, A[1] + (2 * (B[1] - A[1])) / 3], B),
      elbow: { d: poly(A, [12, 19], [12, 7], B) },
    },
    head: { d: head(B, ux, uy, 3.5), elbow: { d: head(B, 1, 0, 3.5) } },
  },
  timing: { link: { ease: 'outBack' }, head: { ease: 'outBack' } },
}));
