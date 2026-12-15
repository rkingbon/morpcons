/** @mc-source  Ozone Layer: intact ↔ thinning — the shielding arc over the globe pulls apart into gaps and a ray slips through the hole. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const C = [12, 15];
const R = 9.5;
const seg = (a0, a1) => arc(C[0], C[1], R, a0, a1);

export default registerMorpCon(defineMorpCon({
  name: 'ozone',
  title: 'Ozone Layer',
  category: 'sky',
  tier: 'paid',
  tags: ['ozone', 'layer', 'atmosphere', 'climate', 'uv'],
  states: ['intact', 'thinning'],
  duration: 650,
  parts: {
    globe: { d: circle(C[0], C[1], 6) },
    equator: { d: line(6, 15, 18, 15) },
    meridian: { d: 'M 12 9 C 8.8 11.4 8.8 18.6 12 21 C 15.2 18.6 15.2 11.4 12 9' },
    a1: { d: seg(198, 242), thinning: { d: seg(198, 228) } },
    a2: { d: seg(242, 298), thinning: { d: seg(246, 257) } },
    a3: { d: seg(298, 342), thinning: { d: seg(284, 342) } },
    ray: { d: line(12, 2, 12, 2), opacity: 0, thinning: { d: line(12, 2, 12, 7.5), opacity: 1 } },
  },
  transitions: {
    'intact>thinning': { a1: { span: 0.6 }, a3: { span: 0.6 }, a2: { span: 0.6 }, ray: { delay: 0.45, span: 0.55, ease: 'out' } },
    'thinning>intact': { ray: { span: 0.35 }, a1: { delay: 0.2, span: 0.8, ease: 'outBack' }, a2: { delay: 0.2, span: 0.8, ease: 'outBack' }, a3: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
}));
