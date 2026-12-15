/** @mc-source  Guides: hidden ↔ shown — dashed ruler guides draw across the canvas and the box snaps to them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// Two dashed guides (one horizontal, one vertical) crossing near the top-left corner.
const SEG = [[2.5, 5.5], [8.5, 11.5], [14.5, 17.5], [20.5, 21.5]];
const dashes = {};
SEG.forEach(([a, b], i) => {
  dashes[`h${i}`] = { d: line(a, 5, b, 5), draw: 0, opacity: 0, shown: { draw: 1, opacity: 1 } };
  dashes[`v${i}`] = { d: line(5, a, 5, b), draw: 0, opacity: 0, shown: { draw: 1, opacity: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'guides',
  title: 'Guides',
  category: 'creative',
  tier: 'paid',
  tags: ['guides', 'lines', 'ruler', 'layout'],
  states: ['hidden', 'shown'],
  duration: 560,
  parts: {
    ...dashes,
    box: { d: rect(6.5, 6.5, 11, 11, 2), shown: { d: rect(9, 9, 11, 11, 2) } },
  },
  transitions: {
    'hidden>shown': {
      ...Object.fromEntries(Object.keys(dashes).map((k) => [k, { delay: Number(k[1]) * 0.1, span: 0.45, ease: 'out' }])),
      box: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
    'shown>hidden': {
      ...Object.fromEntries(Object.keys(dashes).map((k) => [k, { delay: (3 - Number(k[1])) * 0.08, span: 0.4 }])),
      box: { span: 0.7 },
    },
  },
}));
