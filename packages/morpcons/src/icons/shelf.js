/** @mc-source  Shelf Stock: empty → half → stocked — boxes slide onto the shelf boards from the side until both rows are full. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const box = (x, y, on) => ({
  d: rect(x, y, 5.5, 5, 1),
  opacity: 0,
  x: 9,
  ...Object.fromEntries(on.map((s) => [s, { opacity: 1, x: 0 }])),
});

export default registerMorpCon(defineMorpCon({
  name: 'shelf',
  title: 'Shelf Stock',
  category: 'retail',
  tier: 'paid',
  tags: ['stock', 'in stock', 'out of stock', 'shelf', 'availability'],
  states: ['empty', 'half', 'stocked'],
  duration: 700,
  parts: {
    frame: { d: 'M 3 3 L 3 21 M 21 3 L 21 21 M 3 11 L 21 11 M 3 20 L 21 20' },
    b1: box(5.5, 15, ['half', 'stocked']),
    b2: box(13, 15, ['half', 'stocked']),
    b3: box(5.5, 6, ['stocked']),
    b4: box(13, 6, ['stocked']),
  },
  timing: {
    b1: { delay: 0.15, span: 0.85, ease: 'out' }, b2: { span: 0.7, ease: 'out' },
    b3: { delay: 0.15, span: 0.85, ease: 'out' }, b4: { span: 0.7, ease: 'out' },
  },
}));
