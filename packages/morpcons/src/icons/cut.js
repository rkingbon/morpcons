/** @mc-source  Cut: idle ↔ cut — upright scissors close their blades and snip the dashed selection line above, whose two halves droop apart. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const P = [12, 12.5]; // pivot
const R = 2.5;
const blade = (ringAt, tipAt) => {
  const [cx, cy] = polar(P[0], P[1], 6, ringAt);
  const [x1, y1] = polar(P[0], P[1], 6 - R, ringAt);
  const [x2, y2] = polar(P[0], P[1], 7.6, tipAt);
  return { ring: circle(cx, cy, R), blade: line(x1, y1, x2, y2) };
};
const A = blade(135, -45);
const B = blade(45, -135);
const half = (d, rot) => ({ d, origin: P, cut: { rotate: rot } });
const Y = 4;
const left = (d) => ({ d, origin: [10.5, Y], cut: { rotate: -14, x: -1, y: 0.6 } });
const right = (d) => ({ d, origin: [13.5, Y], cut: { rotate: 14, x: 1, y: 0.6 } });

export default registerMorpCon(defineMorpCon({
  name: 'cut',
  title: 'Cut',
  category: 'text',
  tier: 'free',
  tags: ['cut', 'scissors', 'clip', 'ctrl x', 'remove', 'trim'],
  states: ['idle', 'cut'],
  duration: 500,
  parts: {
    ringA: half(A.ring, -22),
    bladeA: half(A.blade, -22),
    ringB: half(B.ring, 22),
    bladeB: half(B.blade, 22),
    d1: left(line(3, Y, 5, Y)),
    d2: left(line(7.5, Y, 9.5, Y)),
    d3: right(line(14.5, Y, 16.5, Y)),
    d4: right(line(19, Y, 21, Y)),
  },
  timing: {
    ringA: { span: 0.5, ease: 'in' },
    bladeA: { span: 0.5, ease: 'in' },
    ringB: { span: 0.5, ease: 'in' },
    bladeB: { span: 0.5, ease: 'in' },
    d1: { delay: 0.42, span: 0.58, ease: 'outBack' },
    d2: { delay: 0.42, span: 0.58, ease: 'outBack' },
    d3: { delay: 0.42, span: 0.58, ease: 'outBack' },
    d4: { delay: 0.42, span: 0.58, ease: 'outBack' },
  },
}));
