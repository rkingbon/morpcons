/** @mc-source  Vase: empty → flowers — three stems slide up out of the vase and their blooms pop open one by one. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const vase = 'M 9.5 12 L 14.5 12 C 14.5 13.8 17.5 14.8 17.5 17.5 C 17.5 20 15.5 21 12 21 C 8.5 21 6.5 20 6.5 17.5 C 6.5 14.8 9.5 13.8 9.5 12 Z';
const stems = [[12, 3.8], [6.5, 6.5], [17.5, 6.5]];

export default registerMorpCon(defineMorpCon({
  name: 'vase',
  title: 'Vase',
  category: 'household',
  tier: 'paid',
  tags: ['vase', 'flowers', 'bouquet', 'decor', 'table'],
  states: ['empty', 'flowers'],
  duration: 720,
  parts: {
    vase: { d: vase },
    ...Object.fromEntries(stems.map(([x, y], i) => [`s${i}`, { d: line(12, 12, x, y + 2), draw: 0, flowers: { draw: 1 } }])),
    ...Object.fromEntries(stems.map(([x, y], i) => [`f${i}`, { d: circle(x, y, 1.6), origin: [x, y], scale: 0, opacity: 0, flowers: { scale: 1, opacity: 1 } }])),
  },
  transitions: {
    'empty>flowers': {
      ...Object.fromEntries(stems.map((_, i) => [`s${i}`, { delay: i * 0.1, span: 0.45, ease: 'out' }])),
      ...Object.fromEntries(stems.map((_, i) => [`f${i}`, { delay: 0.4 + i * 0.12, span: 0.35, ease: 'outBack' }])),
    },
    'flowers>empty': {
      ...Object.fromEntries(stems.map((_, i) => [`f${i}`, { delay: i * 0.05, span: 0.3 }])),
      ...Object.fromEntries(stems.map((_, i) => [`s${i}`, { delay: 0.3, span: 0.5, ease: 'in' }])),
    },
  },
}));
