/** @mc-source  Scissors: open ↔ cut — the two blades swing shut around the pivot and the dashed cut line ahead splits apart. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const P = [9, 12]; // pivot
const R = 2.6; // ring radius
const blade = (ringAt, tipAt) => {
  const [cx, cy] = polar(P[0], P[1], 6.4, ringAt);
  const [x1, y1] = polar(P[0], P[1], 6.4 - R, ringAt);
  const [x2, y2] = polar(P[0], P[1], 7.5, tipAt);
  return { ring: circle(cx, cy, R), blade: line(x1, y1, x2, y2) };
};
const A = blade(225, 45);
const B = blade(135, -45);
const half = (d, rot) => ({ d, origin: P, cut: { rotate: rot } });

export default registerMorpCon(defineMorpCon({
  name: 'scissors',
  title: 'Scissors',
  category: 'creative',
  tier: 'free',
  tags: ['scissors', 'cut', 'trim', 'craft'],
  states: ['open', 'cut'],
  duration: 480,
  parts: {
    ringA: half(A.ring, -20),
    bladeA: half(A.blade, -20),
    ringB: half(B.ring, 20),
    bladeB: half(B.blade, 20),
    dash1: { d: line(17, 12, 18.5, 12), cut: { y: -1.2, rotate: -15 }, origin: [17.75, 12] },
    dash2: { d: line(20.5, 12, 22, 12), cut: { y: 1.2, rotate: 15 }, origin: [21.25, 12] },
  },
  timing: {
    ringA: { span: 0.55, ease: 'in' },
    bladeA: { span: 0.55, ease: 'in' },
    ringB: { span: 0.55, ease: 'in' },
    bladeB: { span: 0.55, ease: 'in' },
    dash1: { delay: 0.45, span: 0.55, ease: 'outBack' },
    dash2: { delay: 0.5, span: 0.5, ease: 'outBack' },
  },
}));
