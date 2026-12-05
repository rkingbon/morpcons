/** @mc-source  Split Bill: whole ↔ split — a torn edge zigzags down the receipt and the two halves slide apart with a slight tilt. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const seam = [[12, 3], [11, 6], [12.8, 9], [11, 12], [12.8, 15], [11, 18], [12, 20]];
const L = { x: -2.6, rotate: -5 };
const R = { x: 2.6, rotate: 5 };
const left = { origin: [8, 20] };
const right = { origin: [16, 20] };

export default registerMorpCon(defineMorpCon({
  name: 'split-bill',
  title: 'Split Bill',
  category: 'money',
  tier: 'paid',
  tags: ['split', 'bill', 'share cost', 'group', 'divide'],
  states: ['whole', 'split'],
  duration: 560,
  parts: {
    paperL: { d: poly([12, 3], [5, 3], [5, 21], [7.4, 19.5], [9.7, 21], [12, 20]), ...left, split: L },
    paperR: { d: poly([12, 3], [19, 3], [19, 21], [16.6, 19.5], [14.3, 21], [12, 20]), ...right, split: R },
    tearL: { d: poly(...seam), ...left, draw: 0, split: { ...L, draw: 1 } },
    tearR: { d: poly(...seam), ...right, draw: 0, split: { ...R, draw: 1 } },
    l1L: { d: line(8.5, 8, 11.9, 8), ...left, split: L },
    l1R: { d: line(12, 8, 15.5, 8), ...right, split: R },
    l2L: { d: line(8.5, 13, 11.8, 13), ...left, split: L },
    l2R: { d: line(11.8, 13, 14, 13), ...right, split: R },
  },
  transitions: {
    'whole>split': {
      tearL: { span: 0.9, ease: 'out' }, tearR: { span: 0.9, ease: 'out' },
      ...Object.fromEntries(['paperL', 'paperR', 'l1L', 'l1R', 'l2L', 'l2R'].map((k) => [k, { span: 0.9, ease: 'outBack' }])),
    },
    'split>whole': Object.fromEntries(['paperL', 'paperR', 'l1L', 'l1R', 'l2L', 'l2R', 'tearL', 'tearR'].map((k) => [k, { span: 0.8, ease: 'inOut' }])),
  },
}));
