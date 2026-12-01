/** @mc-source  Yoga Mat: rolled ↔ unrolled — the rolled tube flattens out onto the floor and its spiral end unwinds. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

// The rolled end: a spiral that winds out to the top of the tube.
const N = 9;
const spiral = Array.from({ length: N }, (_, i) => {
  const s = i / (N - 1);
  const a = ((-90 - 300 * (1 - s)) * Math.PI) / 180;
  const r = 1.4 + 2.6 * s;
  return [7 + r * Math.cos(a) * 0.9, 11.5 + r * Math.sin(a)];
});
// Unrolled: the spiral lies flat along the mat's left edge.
const edge = Array.from({ length: N }, (_, i) => [3 + (4 * i) / (N - 1), 20 - (7 * i) / (N - 1)]);

const tube = [[7, 7.5, 0], [19.5, 7.5, 0], [19.5, 15.5, 0], [7, 15.5, 0]];
const flat = [[7, 13, 0], [21.5, 13, 0], [17.5, 20, 0], [3, 20, 0]];

export default registerMorpCon(defineMorpCon({
  name: 'yoga-mat',
  title: 'Yoga Mat',
  category: 'fitness',
  tier: 'paid',
  tags: ['mat', 'yoga', 'pilates', 'exercise', 'floor'],
  states: ['rolled', 'unrolled'],
  duration: 620,
  parts: {
    body: { d: blob(tube, { closed: false }), unrolled: { d: blob(flat, { closed: false }) } },
    cap: { d: blob(spiral, { closed: false }), unrolled: { d: blob(edge, { closed: false }) } },
  },
  transitions: {
    'rolled>unrolled': {
      cap: { span: 0.8, ease: 'inOut' },
      body: { delay: 0.1, span: 0.9, ease: 'outBack' },
    },
    'unrolled>rolled': {
      body: { span: 0.8 },
      cap: { delay: 0.2, span: 0.8, ease: 'out' },
    },
  },
}));
