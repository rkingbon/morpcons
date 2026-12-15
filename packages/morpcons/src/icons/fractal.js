/** @mc-source  Fractal: simple ↔ subdivided — a triangle splits into three corner triangles, and each of those splits again. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

const A = [12, 3];
const L = [2.5, 19.5];
const R = [21.5, 19.5];
const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const cen = (p, q, r) => [(p[0] + q[0] + r[0]) / 3, (p[1] + q[1] + r[1]) / 3];
// the inverted (cut-out) triangle inside triangle p q r
const hole = (p, q, r) => [mid(p, q), mid(q, r), mid(r, p)];

const parts = { outer: { d: polygon(A, R, L) } };
const timing = {};
const add = (key, tri, delay) => {
  const pts = hole(...tri);
  parts[key] = { d: polygon(...pts), origin: cen(...pts), scale: 0, opacity: 0, subdivided: { scale: 1, opacity: 1 } };
  timing[key] = { delay, span: 0.5, ease: 'outBack' };
};
add('h0', [A, R, L], 0);
const [mAR, mRL, mLA] = hole(A, R, L);
add('h1', [A, mAR, mLA], 0.32);
add('h2', [mAR, R, mRL], 0.4);
add('h3', [mLA, mRL, L], 0.48);

export default registerMorpCon(defineMorpCon({
  name: 'fractal',
  title: 'Fractal',
  category: 'geometry',
  tier: 'paid',
  tags: ['fractal', 'sierpinski', 'recursive', 'pattern', 'self-similar'],
  states: ['simple', 'subdivided'],
  duration: 820,
  parts,
  timing,
  transitions: {
    'subdivided>simple': {
      h0: { delay: 0.3, span: 0.5, ease: 'inOut' },
      h1: { delay: 0, span: 0.4, ease: 'inOut' },
      h2: { delay: 0.05, span: 0.4, ease: 'inOut' },
      h3: { delay: 0.1, span: 0.4, ease: 'inOut' },
    },
  },
}));
