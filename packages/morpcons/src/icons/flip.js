/** @mc-source  Flip normal ↔ flipped — the solid shape and its outline ghost swap sides across the dashed axis. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const tri = (x0, x1) => polygon([x0, 7], [x1, 12], [x0, 17]);
const dashes = {};
[[2.5, 4.5], [7.5, 9.5], [14.5, 16.5], [19.5, 21.5]].forEach(([a, b], i) => {
  dashes[`dash${i}`] = { d: line(12, a, 12, b), opacity: 0.55 };
});

export default registerMorpCon(defineMorpCon({
  name: 'flip',
  title: 'Flip',
  category: 'creative',
  tier: 'paid',
  tags: ['flip', 'mirror', 'reflect', 'flip horizontal', 'symmetry', 'transform', 'image', 'flipped'],
  states: ['normal', 'flipped'],
  duration: 540,
  parts: {
    ...dashes,
    solid: { d: tri(3, 8.5), fill: 1, flipped: { d: tri(21, 15.5) } },
    ghost: { d: tri(21, 15.5), opacity: 0.45, flipped: { d: tri(3, 8.5) } },
  },
  timing: {
    solid: { ease: 'inOut' },
    ghost: { delay: 0.08, span: 0.92, ease: 'inOut' },
  },
}));
