/** @mc-source  Photo Filter: none ↔ applied — three overlapping circles slide closer together and tint, blending where they overlap. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polar } from '../shapes.js';

const C = [12, 12.5];
const at = (deg, r) => polar(C[0], C[1], r, deg);
const parts = {};
[-90, 30, 150].forEach((deg, i) => {
  const [x0, y0] = at(deg, 4.2);
  const [x1, y1] = at(deg, 3.4);
  parts[`t${i}`] = { d: circle(x0, y0, 5.2), fill: 1, opacity: 0, applied: { d: circle(x1, y1, 5.2), opacity: 0.22 } };
  parts[`c${i}`] = { d: circle(x0, y0, 5.2), applied: { d: circle(x1, y1, 5.2) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'photo-filter',
  title: 'Photo Filter',
  category: 'camera',
  tier: 'paid',
  tags: ['filter', 'preset', 'photo', 'look'],
  states: ['none', 'applied'],
  duration: 600,
  parts,
  timing: {
    t0: { delay: 0.1, span: 0.7 }, t1: { delay: 0.2, span: 0.7 }, t2: { delay: 0.3, span: 0.7 },
    c0: { span: 0.7, ease: 'outBack' }, c1: { delay: 0.05, span: 0.7, ease: 'outBack' }, c2: { delay: 0.1, span: 0.7, ease: 'outBack' },
  },
}));
