/** @mc-source  Grayscale: color ↔ gray — the three RGB channel circles slide together into one evenly gray disc. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const rgb = [[12, 8.6], [8.6, 14.6], [15.4, 14.6]];
const parts = {};
rgb.forEach(([x, y], i) => {
  parts[`c${i}`] = { d: circle(x, y, 5.4), gray: { d: circle(12, 12, 9), fill: 0.35, opacity: i ? 0 : 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'grayscale',
  title: 'Grayscale',
  category: 'inclusive',
  tier: 'paid',
  tags: ['grayscale', 'monochrome', 'display', 'color filter', 'focus', 'digital wellbeing'],
  states: ['color', 'gray'],
  duration: 600,
  parts,
  transitions: {
    'color>gray': { c0: { ease: 'inOut' }, c1: { delay: 0.06, span: 0.94, ease: 'inOut' }, c2: { delay: 0.12, span: 0.88, ease: 'inOut' } },
    'gray>color': { c0: { ease: 'outBack' }, c1: { delay: 0.06, span: 0.94, ease: 'outBack' }, c2: { delay: 0.12, span: 0.88, ease: 'outBack' } },
  },
}));
