/** @mc-source  Clover: three-leaf ↔ four-leaf — the three leaves turn apart and a fourth heart-shaped leaf grows into the gap. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

const C = [12, 10.5]; // where the leaves meet
// Heart-shaped leaf pointing up from the center, tip at C. Rotated per leaf with `rotate`.
const heart = blob([
  [12, 10.5, 0], [15, 7.4], [15.4, 4.9], [13.8, 3.6], [12, 4.6, 0], [10.2, 3.6], [8.6, 4.9], [9, 7.4],
]);
const leaf = (from, to) => ({ d: heart, origin: C, rotate: from, 'four-leaf': { rotate: to } });

export default registerMorpCon(defineMorpCon({
  name: 'clover',
  title: 'Clover',
  category: 'outdoors',
  tier: 'paid',
  tags: ['clover', 'luck', 'shamrock', 'lucky', 'irish'],
  states: ['three-leaf', 'four-leaf'],
  duration: 620,
  parts: {
    stem: { d: blob([[12, 11], [12.2, 16], [13.8, 21]], { closed: false }) },
    a: leaf(0, -45),
    b: leaf(112, 45),
    c: leaf(-112, -135),
    d: { d: heart, origin: C, rotate: 135, scale: 0, opacity: 0, 'four-leaf': { rotate: 135, scale: 1, opacity: 1 } },
  },
  transitions: {
    'three-leaf>four-leaf': {
      a: { span: 0.55, ease: 'outBack' },
      b: { span: 0.55, ease: 'outBack' },
      c: { span: 0.55, ease: 'outBack' },
      d: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
    'four-leaf>three-leaf': {
      d: { span: 0.45, ease: 'in' },
      a: { delay: 0.3, span: 0.7, ease: 'outBack' },
      b: { delay: 0.3, span: 0.7, ease: 'outBack' },
      c: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
