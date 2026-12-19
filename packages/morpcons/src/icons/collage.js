/** @mc-source  Collage: single ↔ collage — the photo frame splits into four tiles while the mountain shrinks into one of them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

const FULL = rect(3, 3, 18, 18, 2);
const tile = (x, y) => ({ d: FULL, collage: { d: rect(x, y, 8, 8, 1.5) } });

export default registerMorpCon(defineMorpCon({
  name: 'collage',
  title: 'Collage',
  category: 'camera',
  tier: 'paid',
  tags: ['collage', 'layout', 'photos', 'grid'],
  states: ['single', 'collage'],
  duration: 640,
  parts: {
    a: tile(3, 3),
    b: tile(13, 3),
    c: tile(3, 13),
    d: tile(13, 13),
    ridge: { d: poly([3.5, 19], [10, 12], [14, 16], [16.5, 13.5], [20.5, 17.5]), collage: { d: poly([13.5, 20.5], [16, 17], [17.2, 18.5], [18.2, 17.4], [20.5, 20.5]) } },
    sun: { d: circle(16.5, 7.5, 1.5), collage: { d: circle(7, 7, 1.2) } },
  },
  timing: { a: { span: 0.8, ease: 'outBack' }, b: { span: 0.8, ease: 'outBack' }, c: { span: 0.8, ease: 'outBack' }, d: { span: 0.8, ease: 'outBack' } },
}));
