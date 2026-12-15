/** @mc-source  Meetup: apart ↔ met — two pins slide toward each other and merge with a spark. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Map pin with head centre (cx, cy) and head radius r; tip 1.71·r below the centre.
const pinD = (cx, cy, r) => {
  const s = r / 7;
  return `M ${f(cx)} ${f(cy + 12 * s)} C ${f(cx - 2.5 * s)} ${f(cy + 9.7 * s)} ${f(cx - 7 * s)} ${f(cy + 5.3 * s)} ${f(cx - 7 * s)} ${f(cy)} ` +
    `A ${f(7 * s)} ${f(7 * s)} 0 0 1 ${f(cx + 7 * s)} ${f(cy)} C ${f(cx + 7 * s)} ${f(cy + 5.3 * s)} ${f(cx + 2.5 * s)} ${f(cy + 9.7 * s)} ${f(cx)} ${f(cy + 12 * s)} Z`;
};
const Y = 11.5, R = 4.4, DX = 5.4;
// three short spark rays above the merged pin
const rays = [-150, -90, -30].map((a) => {
  const [x0, y0] = polar(12, Y, R + 2.2, a);
  const [x1, y1] = polar(12, Y, R + 4.2, a);
  return line(x0, y0, x1, y1);
}).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'meetup',
  title: 'Meetup',
  category: 'maps',
  tier: 'paid',
  tags: ['meetup', 'meet', 'friends', 'rendezvous', 'pins'],
  states: ['apart', 'met'],
  duration: 620,
  parts: {
    pinA: { d: pinD(12, Y, R), origin: [12, Y], x: -DX, met: { x: 0 } },
    dotA: { d: circle(12, Y, 1.4), origin: [12, Y], x: -DX, fill: 1, met: { x: 0 } },
    pinB: { d: pinD(12, Y, R), origin: [12, Y], x: DX, met: { x: 0 } },
    dotB: { d: circle(12, Y, 1.4), origin: [12, Y], x: DX, fill: 1, met: { x: 0 } },
    spark: { d: rays, origin: [12, Y], draw: 0, opacity: 0, scale: 0.7, met: { draw: 1, opacity: 1, scale: 1 } },
  },
  transitions: {
    'apart>met': {
      pinA: { span: 0.6, ease: 'in' }, dotA: { span: 0.6, ease: 'in' },
      pinB: { span: 0.6, ease: 'in' }, dotB: { span: 0.6, ease: 'in' },
      spark: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
    'met>apart': {
      spark: { span: 0.3 },
      pinA: { delay: 0.15, span: 0.85, ease: 'outBack' }, dotA: { delay: 0.15, span: 0.85, ease: 'outBack' },
      pinB: { delay: 0.15, span: 0.85, ease: 'outBack' }, dotB: { delay: 0.15, span: 0.85, ease: 'outBack' },
    },
  },
}));
