/** @mc-source  Watermelon: whole ↔ slice — the stripes fade, the round melon reshapes into a triangular slice and the rind line and seeds appear. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, arc, blob, circle, ellipsePts, polar } from '../shapes.js';

// Slice: tip at the top, straight sides, round rind at the bottom (circle centre (12, 8.5)). 10 points.
const arcPts = [45, 67.5, 90, 112.5, 135].map((a) => polar(12, 8.5, 12, a));
const slice = [
  [12, 3.5, 0],
  [14.8, 8, 0.4], [17.7, 12.5, 0.4],
  [...arcPts[0], 0], ...arcPts.slice(1, 4), [...arcPts[4], 0],
  [6.3, 12.5, 0.4], [9.2, 8, 0.4],
];
const whole = align(ellipsePts(12, 12, 9, 9, 10), slice);
const stripe = (s) => blob([[12 + s * 3.2, 4.2], [12 + s * 4.6, 12], [12 + s * 3.2, 19.8]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'watermelon',
  title: 'Watermelon',
  category: 'food',
  tier: 'paid',
  tags: ['watermelon', 'melon', 'fruit', 'summer', 'slice'],
  states: ['whole', 'slice'],
  duration: 620,
  parts: {
    body: { d: blob(whole), slice: { d: blob(slice) } },
    stripeL: { d: stripe(-1), slice: { draw: 0, opacity: 0 } },
    stripeR: { d: stripe(1), slice: { draw: 0, opacity: 0 } },
    rind: { d: arc(12, 8.5, 9.5, 52, 128), draw: 0, slice: { draw: 1 } },
    seedA: { d: circle(10, 12.5, 0.9), fill: 1, scale: 0, origin: [10, 12.5], slice: { scale: 1 } },
    seedB: { d: circle(14, 12.5, 0.9), fill: 1, scale: 0, origin: [14, 12.5], slice: { scale: 1 } },
    seedC: { d: circle(12, 9, 0.9), fill: 1, scale: 0, origin: [12, 9], slice: { scale: 1 } },
  },
  transitions: {
    'whole>slice': {
      stripeL: { span: 0.35 },
      stripeR: { span: 0.35 },
      body: { delay: 0.15, span: 0.75, ease: 'outBack' },
      rind: { delay: 0.5, span: 0.5, ease: 'out' },
      seedA: { delay: 0.6, span: 0.4, ease: 'outBack' },
      seedB: { delay: 0.67, span: 0.33, ease: 'outBack' },
      seedC: { delay: 0.54, span: 0.4, ease: 'outBack' },
    },
    'slice>whole': {
      seedA: { span: 0.3 },
      seedB: { span: 0.3 },
      seedC: { span: 0.3 },
      rind: { span: 0.35 },
      body: { delay: 0.15, span: 0.75, ease: 'inOut' },
      stripeL: { delay: 0.6, span: 0.4 },
      stripeR: { delay: 0.6, span: 0.4 },
    },
  },
}));
