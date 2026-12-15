/** @mc-source  Shape Morph: circle ↔ square — the circle twists a quarter turn as its edges straighten and its corners sharpen into a square. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts } from '../shapes.js';

const C = [12, 12];
const CIRCLE = ellipsePts(12, 12, 8.6, 8.6, 8).map(([x, y]) => [x, y, 1]);
// same order as the circle: top-mid, top-right corner, right-mid, …
const SQUARE = [[12, 4.5], [19.5, 4.5, 0], [19.5, 12], [19.5, 19.5, 0], [12, 19.5], [4.5, 19.5, 0], [4.5, 12], [4.5, 4.5, 0]]
  .map((p) => (p.length > 2 ? p : [...p, 1]));

export default registerMorpCon(defineMorpCon({
  name: 'morph',
  title: 'Shape Morph',
  category: 'geometry',
  tier: 'paid',
  tags: ['morph', 'transform', 'shape', 'tween', 'change'],
  states: ['circle', 'square'],
  duration: 720,
  parts: {
    shape: { d: blob(CIRCLE), origin: C, square: { d: blob(SQUARE), rotate: 90 } },
  },
  timing: {
    shape: { span: 1, ease: 'inOut' },
  },
}));
