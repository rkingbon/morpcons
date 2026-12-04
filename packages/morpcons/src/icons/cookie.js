/** @mc-source  Cookie: whole ↔ broken — the round cookie snaps along a zigzag crack and the halves tip apart. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const zig = poly([12, 3.5], [10.2, 8], [13.6, 12], [10.4, 16], [12, 20.5]);
const left = { origin: [12, 21], broken: { x: -1.6, rotate: -7 } };
const right = { origin: [12, 21], broken: { x: 1.6, rotate: 7 } };

export default registerMorpCon(defineMorpCon({
  name: 'cookie',
  title: 'Cookie',
  category: 'food',
  tier: 'paid',
  tags: ['cookie', 'biscuit', 'snack', 'sweet', 'bake'],
  states: ['whole', 'broken'],
  duration: 560,
  parts: {
    arcL: { d: 'M 12 3.5 A 8.5 8.5 0 0 0 12 20.5', ...left },
    arcR: { d: 'M 12 3.5 A 8.5 8.5 0 0 1 12 20.5', ...right },
    jagL: { d: zig, draw: 0, ...left, broken: { ...left.broken, draw: 1 } },
    jagR: { d: zig, draw: 0, ...right, broken: { ...right.broken, draw: 1 } },
    c1: { d: circle(7.5, 9, 0.9), fill: 1, ...left },
    c2: { d: circle(8.5, 15.5, 0.9), fill: 1, ...left },
    c3: { d: circle(16.5, 8.5, 0.9), fill: 1, ...right },
    c4: { d: circle(15.5, 16, 0.9), fill: 1, ...right },
    c5: { d: circle(17, 12.3, 0.7), fill: 1, ...right },
  },
  transitions: {
    'whole>broken': {
      jagL: { span: 0.35, ease: 'out' },
      jagR: { span: 0.35, ease: 'out' },
      arcL: { delay: 0.3, span: 0.7, ease: 'outBack' },
      arcR: { delay: 0.3, span: 0.7, ease: 'outBack' },
      c1: { delay: 0.3, span: 0.7, ease: 'outBack' },
      c2: { delay: 0.3, span: 0.7, ease: 'outBack' },
      c3: { delay: 0.3, span: 0.7, ease: 'outBack' },
      c4: { delay: 0.3, span: 0.7, ease: 'outBack' },
      c5: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'broken>whole': {
      arcL: { span: 0.6, ease: 'in' },
      arcR: { span: 0.6, ease: 'in' },
      c1: { span: 0.6, ease: 'in' },
      c2: { span: 0.6, ease: 'in' },
      c3: { span: 0.6, ease: 'in' },
      c4: { span: 0.6, ease: 'in' },
      c5: { span: 0.6, ease: 'in' },
      jagL: { delay: 0.6, span: 0.4 },
      jagR: { delay: 0.6, span: 0.4 },
    },
  },
}));
