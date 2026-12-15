/** @mc-source  Touch Target: small ↔ large — four corner brackets spring outward from the fingertip pad to mark a wide tap area. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

// Corner bracket at (cx, cy) with arms of length a pointing inward (sx, sy = ±1).
const corner = (h, a, sx, sy) => poly([12 + sx * h, 12 + sy * (h - a)], [12 + sx * h, 12 + sy * h], [12 + sx * (h - a), 12 + sy * h]);
const corners = {};
[[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy], i) => {
  corners[`q${i}`] = { d: corner(6.2, 2.4, sx, sy), large: { d: corner(9, 3.6, sx, sy) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'touch-target',
  title: 'Touch Target',
  category: 'inclusive',
  tier: 'paid',
  tags: ['touch target', 'tap area', 'motor', 'mobile', 'button size', 'hit area'],
  states: ['small', 'large'],
  duration: 520,
  parts: {
    pad: { d: circle(12, 12, 3) },
    dot: { d: circle(12, 12, 0.6), fill: 1 },
    ...corners,
  },
  timing: Object.fromEntries(Object.keys(corners).map((k) => [k, { ease: 'outBack' }])),
  transitions: {
    'small>large': { pad: { pop: 0.15, span: 0.5 }, dot: { pop: 0.4, span: 0.5 } },
    'large>small': Object.fromEntries(Object.keys(corners).map((k) => [k, { ease: 'inOut' }])),
  },
}));
