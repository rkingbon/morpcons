/** @mc-source  Chart Legend: hidden ↔ shown — the bars close up to the left and three key swatches with label lines slide out beside them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const B = 20;
const tops = [13, 6.5, 10];
const wide = [6, 12, 18];
const tight = [3.5, 7, 10.5];
const rows = [7, 12, 17];

const parts = {};
tops.forEach((top, i) => {
  parts[`bar${i}`] = { d: line(wide[i], B, wide[i], top), shown: { d: line(tight[i], B, tight[i], top) } };
});
rows.forEach((y, i) => {
  parts[`key${i}`] = { d: circle(14.5, y, 1), fill: 1, x: 3, opacity: 0, shown: { fill: 1, x: 0, opacity: 1 } };
  parts[`label${i}`] = { d: line(17.5, y, 20.5, y), x: 3, opacity: 0, shown: { x: 0, opacity: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'chart-legend',
  title: 'Chart Legend',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['legend', 'key', 'labels', 'series', 'chart'],
  states: ['hidden', 'shown'],
  duration: 600,
  parts,
  transitions: {
    'hidden>shown': {
      ...Object.fromEntries(tops.map((_, i) => [`bar${i}`, { span: 0.55, ease: 'inOut' }])),
      ...Object.fromEntries(rows.flatMap((_, i) => [
        [`key${i}`, { delay: 0.3 + i * 0.1, span: 0.45, ease: 'out' }],
        [`label${i}`, { delay: 0.35 + i * 0.1, span: 0.45, ease: 'out' }],
      ])),
    },
    'shown>hidden': {
      ...Object.fromEntries(rows.flatMap((_, i) => [
        [`key${i}`, { delay: (2 - i) * 0.06, span: 0.35, ease: 'in' }],
        [`label${i}`, { delay: (2 - i) * 0.06, span: 0.35, ease: 'in' }],
      ])),
      ...Object.fromEntries(tops.map((_, i) => [`bar${i}`, { delay: 0.35, span: 0.65, ease: 'inOut' }])),
    },
  },
}));
