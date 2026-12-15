/** @mc-source  Pattern: off ↔ tiled — the single motif splits into four copies that step out to the corners of the tile. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const C = [[7, 7], [17, 7], [17, 17], [7, 17]];
const parts = {
  centre: { d: circle(12, 12, 8), tiled: { d: circle(12, 12, 1.2), fill: 1 } },
};
C.forEach(([x, y], i) => {
  parts[`m${i}`] = { d: circle(12, 12, 8), opacity: 0, tiled: { d: circle(x, y, 3), opacity: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'pattern',
  title: 'Pattern',
  category: 'creative',
  tier: 'paid',
  tags: ['pattern', 'tile', 'repeat', 'texture'],
  states: ['off', 'tiled'],
  duration: 600,
  parts,
  transitions: {
    'off>tiled': {
      centre: { span: 0.6, ease: 'inOut' },
      ...Object.fromEntries(C.map((_, i) => [`m${i}`, { delay: i * 0.06, span: 0.76, ease: 'outBack' }])),
    },
    'tiled>off': {
      ...Object.fromEntries(C.map((_, i) => [`m${i}`, { span: 0.75, ease: 'inOut' }])),
      centre: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
