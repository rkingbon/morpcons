/** @mc-source  Crowd: sparse ↔ full — two people are joined by a back row of heads rising up behind them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const sh = (cx, y, r) => `M ${cx - r} ${y} A ${r} ${r} 0 0 1 ${cx + r} ${y}`;
const F = [7, 17];
const M = F.map((x) => `${circle(x, 13, 2.7)} ${sh(x, 21.5, 4.6)} Z`).join(' ');
const back = (cx) => ({
  h: { d: circle(cx, 9, 0), mask: 'm', opacity: 0, full: { d: circle(cx, 6, 2.3), opacity: 1 } },

});
const B1 = back(3.6);
const B2 = back(12);
const B3 = back(20.4);

export default registerMorpCon(defineMorpCon({
  name: 'crowd',
  title: 'Crowd',
  category: 'people',
  tier: 'paid',
  tags: ['crowd', 'audience', 'people', 'attendance', 'many', 'event'],
  states: ['sparse', 'full'],
  duration: 640,
  parts: {
    m: { role: 'mask', d: M, fill: 1, maskWidth: 2.6 },
    h2: B2.h, h1: B1.h, h3: B3.h,
    headL: { d: circle(F[0], 13, 2.7) },
    bodyL: { d: sh(F[0], 21.5, 4.6) },
    headR: { d: circle(F[1], 13, 2.7) },
    bodyR: { d: sh(F[1], 21.5, 4.6) },
  },
  timing: {
    h2: { span: 0.6, ease: 'outBack' },
    h1: { delay: 0.2, span: 0.6, ease: 'outBack' },
    h3: { delay: 0.3, span: 0.6, ease: 'outBack' },
  },
}));
