/** @mc-source  Tag → Sale — the price tag collapses into the slash of a percent sign; its hole becomes one of the rings. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, circle, resample } from '../shapes.js';

// Price tag hanging from the top right, pointing down-left along the % slash. 5 corners → 12 points.
const tag = resample([[21, 3, 0.3], [21, 11.6, 0.3], [11.6, 21, 0.35], [3, 12.4, 0.35], [12.4, 3, 0.3]], 12);
// Slash: a closed loop flattened onto one line (out along it, then back), so it strokes as a single line.
const A = [17.6, 6.4], B = [6.4, 17.6];
const lerp = (t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, 0];
const slash = align([0, 0.2, 0.4, 0.6, 0.8, 1, 1, 0.8, 0.6, 0.4, 0.2, 0].map(lerp), tag);

export default registerMorpCon(defineMorpCon({
  name: 'tag-sale',
  title: 'Tag to Sale',
  category: 'commerce',
  tier: 'paid',
  tags: ['tag', 'price', 'sale', 'discount', 'percent', 'offer', 'deal', 'coupon', 'promo'],
  states: ['tag', 'sale'],
  duration: 640,
  parts: {
    body: { d: blob(tag), sale: { d: blob(slash) } },
    ringA: { d: circle(16.4, 7.6, 1.4), sale: { d: circle(7, 7, 2.4) } },
    ringB: { d: circle(17, 17, 2.4), scale: 0, origin: [17, 17], sale: { scale: 1 } },
  },
  transitions: {
    'tag>sale': {
      body: { span: 0.7, ease: 'inOut' },
      ringA: { delay: 0.2, span: 0.6, ease: 'outBack' },
      ringB: { delay: 0.55, span: 0.45, ease: 'outBack', pop: 0.25 },
    },
    'sale>tag': {
      ringB: { span: 0.3 },
      body: { delay: 0.15, span: 0.75, ease: 'inOut' },
      ringA: { delay: 0.25, span: 0.6 },
    },
  },
}));
