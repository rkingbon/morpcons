/** @mc-source  Symmetry: asymmetric ↔ symmetric — a dashed axis draws down the middle and the left half mirrors onto the right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// left half of a vase-like outline, top to bottom along the axis
const LEFT = [[10, 3.5, 0], [6, 6.5], [3, 12], [5.5, 18], [10, 20.5, 0]];
const mirror = (pts) => pts.map(([x, y, k]) => (k == null ? [24 - x, y] : [24 - x, y, k]));
const RIGHT_ODD = [[14, 3.5, 0], [17.5, 9], [20.5, 10.5, 0.2], [17, 16.5], [14, 20.5, 0]];

const DASHES = [[2, 4], [7, 9], [12, 14], [17, 19]];
const parts = {
  left: { d: blob(LEFT, { closed: false }) },
  right: { d: blob(RIGHT_ODD, { closed: false }), symmetric: { d: blob(mirror(LEFT), { closed: false }) } },
};
const timing = { right: { delay: 0.25, span: 0.75, ease: 'outBack' } };
DASHES.forEach(([y1, y2], i) => {
  parts[`a${i}`] = { d: line(12, y1, 12, y2 + 1), draw: 0, symmetric: { draw: 1 } };
  timing[`a${i}`] = { delay: i * 0.08, span: 0.2, ease: 'linear' };
});
parts.cap = { d: line(10, 3.5, 14, 3.5) };
parts.foot = { d: line(10, 20.5, 14, 20.5) };

export default registerMorpCon(defineMorpCon({
  name: 'symmetry',
  title: 'Symmetry',
  category: 'geometry',
  tier: 'paid',
  tags: ['symmetry', 'mirror', 'axis', 'reflect', 'balance'],
  states: ['asymmetric', 'symmetric'],
  duration: 760,
  parts,
  timing,
  transitions: {
    'symmetric>asymmetric': { right: { delay: 0, span: 0.7, ease: 'inOut' } },
  },
}));
