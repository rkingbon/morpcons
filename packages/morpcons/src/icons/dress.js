/** @mc-source  Dress: idle ↔ twirl — the skirt flares outward into a wavy hem, sways and settles. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const W = [12, 10];
const skirt = (l, ly, r, ry, mid, dip) =>
  `M 9.5 10 L ${l} ${ly} Q ${(l + 12) / 2} ${dip} 12 ${mid} Q ${(r + 12) / 2} ${dip} ${r} ${ry} L 14.5 10 Z`;

export default registerMorpCon(defineMorpCon({
  name: 'dress',
  title: 'Dress',
  category: 'retail',
  tier: 'paid',
  tags: ['dress', 'clothing', 'fashion', 'womenswear', 'apparel'],
  states: ['idle', 'twirl'],
  duration: 800,
  parts: {
    bodice: { d: 'M 9 3 Q 12 6 15 3 L 14.5 10 L 9.5 10 Z', origin: W },
    skirt: {
      d: skirt(5, 21, 19, 21, 21, 21.6),
      origin: W,
      twirl: { d: skirt(2.5, 18.5, 21.5, 19.5, 19, 22) },
    },
  },
  timing: { skirt: { ease: 'outBack' } },
  transitions: {
    'idle>twirl': { skirt: { span: 1, wiggle: 7 }, bodice: { span: 1, wiggle: 3 } },
    'twirl>idle': { skirt: { span: 1, wiggle: 5, ease: 'inOut' } },
  },
}));
