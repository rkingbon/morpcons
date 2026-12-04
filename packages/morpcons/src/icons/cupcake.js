/** @mc-source  Cupcake: plain ↔ frosted — the muffin top swells into a frosting peak and a cherry drops on top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

const dome = (pts) => blob(pts, { closed: false });
const plain = [[5, 13, 0], [4.2, 10.5], [7.5, 8], [12, 7.2], [16.5, 8], [19.8, 10.5], [19, 13, 0]];
const frosted = [[5, 13, 0], [3.6, 10.5], [8.5, 8.8], [12, 6.2], [15.5, 8.8], [20.4, 10.5], [19, 13, 0]];

export default registerMorpCon(defineMorpCon({
  name: 'cupcake',
  title: 'Cupcake',
  category: 'food',
  tier: 'paid',
  tags: ['cupcake', 'muffin', 'dessert', 'birthday', 'bake'],
  states: ['plain', 'frosted'],
  duration: 600,
  parts: {
    liner: { d: 'M 5 13 L 19 13 L 17.5 20 A 1 1 0 0 1 16.5 21 L 7.5 21 A 1 1 0 0 1 6.5 20 Z' },
    ridgeL: { d: line(10, 16, 10.3, 18.5) },
    ridgeR: { d: line(14, 16, 13.7, 18.5) },
    top: { d: dome(plain), frosted: { d: dome(frosted) } },
    cherry: { d: circle(12, 3.4, 1.3), fill: 1, y: -6, opacity: 0, origin: [12, 3.4], frosted: { y: 0, opacity: 1 } },
  },
  transitions: {
    'plain>frosted': {
      top: { span: 0.6, ease: 'outBack' },
      cherry: { delay: 0.5, span: 0.5, ease: 'spring' },
    },
    'frosted>plain': {
      cherry: { span: 0.4, ease: 'in' },
      top: { delay: 0.2, span: 0.7, ease: 'inOut' },
    },
  },
}));
