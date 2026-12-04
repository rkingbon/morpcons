/** @mc-source  Polar Area Chart: small ↔ large — four wedges from the centre push out to different radii like a fanning rose. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polar } from '../shapes.js';

const f = (n) => String(Math.round(n * 1000) / 1000);
const C = 12;
const wedge = (a0, a1, r) => {
  const [x0, y0] = polar(C, C, r, a0);
  const [x1, y1] = polar(C, C, r, a1);
  return `M ${C} ${C} L ${f(x0)} ${f(y0)} A ${f(r)} ${f(r)} 0 0 1 ${f(x1)} ${f(y1)} Z`;
};
const angles = [[-90, 0], [0, 90], [90, 180], [180, 270]];
const small = [5, 3, 6, 4];
const large = [9, 5, 7.5, 6];

const parts = {};
angles.forEach(([a0, a1], i) => {
  parts[`w${i}`] = { d: wedge(a0, a1, small[i]), large: { d: wedge(a0, a1, large[i]) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'chart-polar',
  title: 'Polar Area Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['polar', 'rose', 'wedges', 'radial', 'chart'],
  states: ['small', 'large'],
  duration: 600,
  parts,
  transitions: {
    'small>large': Object.fromEntries(angles.map((_, i) => [`w${i}`, { delay: i * 0.08, span: 0.68, ease: 'outBack' }])),
    'large>small': Object.fromEntries(angles.map((_, i) => [`w${i}`, { delay: (3 - i) * 0.08, span: 0.68 }])),
  },
}));
