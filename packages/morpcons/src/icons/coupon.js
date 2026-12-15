/** @mc-source  Coupon: idle ↔ clipped — scissors run along the dashed edge, the dashes close into a solid cut and the coupon drops free. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Dashed rectangle outline: each side split into dashes that grow to fill their gaps when cut.
const X0 = 7.5, X1 = 21.5, Y0 = 7, Y1 = 18;
const dashes = (solid) => [[X0, Y0, X1, Y0], [X1, Y0, X1, Y1], [X1, Y1, X0, Y1], [X0, Y1, X0, Y0]].map(([ax, ay, bx, by]) => {
  const L = Math.hypot(bx - ax, by - ay);
  const n = Math.round(L / 4);
  return Array.from({ length: n }, (_, i) => {
    const t0 = i / n;
    const t1 = solid ? (i + 1) / n : t0 + 0.5 / L;
    return `M ${f(ax + (bx - ax) * t0)} ${f(ay + (by - ay) * t0)} L ${f(ax + (bx - ax) * t1)} ${f(ay + (by - ay) * t1)}`;
  }).join(' ');
}).join(' ');

const scissors = [
  line(5.1, 5.6, 11.5, 9.5),
  line(5.1, 8.4, 11.5, 4.5),
  circle(3.9, 4.6, 1.5),
  circle(3.9, 9.4, 1.5),
].join(' ');
const cut = { x: 0, clipped: { x: 9, opacity: 0 } };
const drop = { origin: [14.5, 12.5], clipped: { y: 2, rotate: -6 } };

export default registerMorpCon(defineMorpCon({
  name: 'coupon',
  title: 'Coupon',
  category: 'retail',
  tier: 'free',
  tags: ['coupon', 'voucher', 'promo code', 'clip', 'offer'],
  states: ['idle', 'clipped'],
  duration: 900,
  parts: {
    m: { role: 'mask', d: scissors, maskWidth: 1.9, ...cut },
    edge: { d: dashes(false), mask: 'm', ...drop, clipped: { ...drop.clipped, d: dashes(true) } },
    t1: { d: line(11, 11, 18.5, 11), ...drop },
    t2: { d: line(11, 14.5, 15.5, 14.5), ...drop },
    scissors: { d: scissors, ...cut },
  },
  timing: {
    m: { span: 0.6, ease: 'inOut' },
    scissors: { span: 0.6, ease: 'inOut' },
    edge: { delay: 0.1, span: 0.9, ease: 'outBack' },
    t1: { delay: 0.55, span: 0.45, ease: 'outBack' },
    t2: { delay: 0.55, span: 0.45, ease: 'outBack' },
  },
  transitions: {
    'clipped>idle': {
      edge: { delay: 0, span: 0.6 }, t1: { delay: 0, span: 0.6 }, t2: { delay: 0, span: 0.6 },
      m: { delay: 0.4, span: 0.6, ease: 'out' }, scissors: { delay: 0.4, span: 0.6, ease: 'out' },
    },
  },
}));
