/** @mc-source  Histogram: skewed ↔ normal — touching bars piled to one side redistribute into a symmetric hump. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const W = 3.4;
const X0 = 3.5;
const BASE = 20.5;
const skewed = [6, 9, 13, 15.5, 17.5];
const normal = [16.5, 11, 5.5, 11, 16.5];

const bin = (i, top) => rect(X0 + i * W, top, W, BASE - top, 0.5);

const parts = {};
skewed.forEach((top, i) => {
  parts[`b${i}`] = { d: bin(i, top), normal: { d: bin(i, normal[i]) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'histogram',
  title: 'Histogram',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['histogram', 'distribution', 'frequency', 'bins', 'statistics'],
  states: ['skewed', 'normal'],
  duration: 600,
  parts,
  transitions: {
    'skewed>normal': Object.fromEntries(skewed.map((_, i) => [`b${i}`, { delay: i * 0.06, span: 0.76, ease: 'outBack' }])),
    'normal>skewed': Object.fromEntries(skewed.map((_, i) => [`b${i}`, { delay: (4 - i) * 0.06, span: 0.76, ease: 'outBack' }])),
  },
}));
