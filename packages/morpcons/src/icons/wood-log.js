/** @mc-source  Wood Log: whole ↔ split — a crack runs down through the rings and the two halves fall apart. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, polar, poly } from '../shapes.js';

// End view of a log: bark ring r 8.5, growth ring r 5, heart r 1.5 — each split into a left and right half
// so the halves can separate. The crack zigzags through the rings, meeting them at x = 12.
const crack = poly([12, 3.5], [13.2, 5.3], [12, 7], [10.8, 8.8], [12, 10.5], [12.9, 12], [12, 13.5], [10.8, 15.2], [12, 17], [13.2, 18.8], [12, 20.5]);
const O = [12, 21];
const half = (side) => {
  const [a0, a1] = side < 0 ? [90, 270] : [-90, 90];
  const split = { x: side * 1.6, y: 0.4, rotate: side * 12 };
  return {
    [`bark${side < 0 ? 'L' : 'R'}`]: { d: arc(12, 12, 8.5, a0, a1), origin: O, split },
    [`ring${side < 0 ? 'L' : 'R'}`]: { d: arc(12, 12, 5, a0, a1), origin: O, split },
    [`check${side < 0 ? 'L' : 'R'}`]: { d: line(...polar(12, 12, 8.5, side < 0 ? 205 : -35), ...polar(12, 12, 6.8, side < 0 ? 205 : -35)), origin: O, split },
    [`heart${side < 0 ? 'L' : 'R'}`]: { d: arc(12, 12, 1.5, a0, a1), origin: O, split },
    [`crack${side < 0 ? 'L' : 'R'}`]: { d: crack, origin: O, draw: 0, split: { ...split, draw: 1 } },
  };
};

const L = half(-1), R = half(1);
const keys = (o) => Object.keys(o);

export default registerMorpCon(defineMorpCon({
  name: 'wood-log',
  title: 'Wood Log',
  category: 'outdoors',
  tier: 'paid',
  tags: ['log', 'wood', 'firewood', 'timber', 'forest'],
  states: ['whole', 'split'],
  duration: 640,
  parts: { ...L, ...R, zip: { d: crack, draw: 0, opacity: 0, split: { draw: 1, opacity: 0 } } },
  transitions: {
    'whole>split': {
      ...Object.fromEntries([...keys(L), ...keys(R)].map((k) => [k, { delay: 0.35, span: 0.65, ease: 'outBack' }])),
      zip: { span: 0.5, flash: 1, ease: 'out' },
    },
    'split>whole': {
      ...Object.fromEntries([...keys(L), ...keys(R)].map((k) => [k, { span: 0.7, ease: 'inOut' }])),
      crackL: { span: 0.7, ease: 'in' },
      crackR: { span: 0.7, ease: 'in' },
    },
  },
}));
