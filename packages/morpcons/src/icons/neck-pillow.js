/** @mc-source  Neck Pillow: flat ↔ inflated — the thin U pillow puffs up into a plump ring and its rounded segment seams appear. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, polar } from '../shapes.js';

const C = [12, 12.5];
// U outline: outer arc from the right tip round the bottom to the left tip, round cap, inner arc back, round cap.
const U = (ro, ri) => {
  const mid = (ro + ri) / 2;
  const cap = (ro - ri) / 2;
  const outer = [-40, 3, 47, 90, 133, 177, 220].map((a) => polar(C[0], C[1], ro, a));
  const inner = [220, 177, 133, 90, 47, 3, -40].map((a) => polar(C[0], C[1], ri, a));
  const capL = polar(...polar(C[0], C[1], mid, 220), cap, 220 + 90);
  const capR = polar(...polar(C[0], C[1], mid, -40), cap, -40 - 90);
  return blob([...outer, capL, ...inner, capR]);
};
const seam = (a, ro, ri) => line(...polar(C[0], C[1], ri, a), ...polar(C[0], C[1], ro, a));
const SEAMS = [25, 90, 155];

export default registerMorpCon(defineMorpCon({
  name: 'neck-pillow',
  title: 'Neck Pillow',
  category: 'trips',
  tier: 'paid',
  tags: ['neck', 'pillow', 'travel', 'comfort', 'flight'],
  states: ['flat', 'inflated'],
  duration: 600,
  parts: {
    pillow: { d: U(8, 4.8), inflated: { d: U(9, 3.6) } },
    ...Object.fromEntries(SEAMS.map((a, i) => [`s${i}`, { d: seam(a, 7.2, 5.6), draw: 0, inflated: { d: seam(a, 8.4, 4.2), draw: 1 } }])),
  },
  transitions: {
    'flat>inflated': {
      pillow: { span: 0.75, ease: 'outBack', pop: 0.04 },
      s0: { delay: 0.45, span: 0.4, ease: 'out' }, s1: { delay: 0.52, span: 0.4, ease: 'out' }, s2: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'inflated>flat': { s0: { span: 0.3 }, s1: { span: 0.3 }, s2: { span: 0.3 }, pillow: { delay: 0.15, span: 0.85, ease: 'inOut' } },
  },
}));
