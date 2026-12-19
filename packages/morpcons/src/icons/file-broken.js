/** @mc-source  Broken File: ok ↔ broken — a jagged crack runs down the page and the two halves tip apart. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const CRACK = poly([10, 3], [12, 8], [9.5, 12], [12.5, 16], [11, 21]);
const L = { origin: [8, 21], broken: { x: -1, rotate: -5 } };
const R = { origin: [16, 21], broken: { x: 1, rotate: 5 } };

export default registerMorpCon(defineMorpCon({
  name: 'file-broken',
  title: 'Broken File',
  category: 'documents',
  tier: 'paid',
  tags: ['broken file', 'corrupted', 'missing', 'error', 'unreadable'],
  states: ['ok', 'broken'],
  duration: 640,
  parts: {
    left: { d: 'M 10 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 11 21', ...L },
    crackL: { d: CRACK, draw: 0, ...L, broken: { ...L.broken, draw: 1 } },
    right: { d: 'M 10 3 L 14 3 L 19 8 L 19 19 A 2 2 0 0 1 17 21 L 11 21', ...R },
    fold: { d: 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8', ...R },
    crackR: { d: CRACK, draw: 0, ...R, broken: { ...R.broken, draw: 1 } },
  },
  transitions: {
    'ok>broken': {
      crackL: { span: 0.45, ease: 'linear' },
      crackR: { span: 0.45, ease: 'linear' },
      left: { delay: 0.4, span: 0.6, ease: 'outBack' },
      right: { delay: 0.4, span: 0.6, ease: 'outBack' },
      fold: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
    'broken>ok': {
      crackL: { delay: 0.45, span: 0.55 },
      crackR: { delay: 0.45, span: 0.55 },
      left: { span: 0.55 },
      right: { span: 0.55 },
      fold: { span: 0.55 },
    },
  },
}));
