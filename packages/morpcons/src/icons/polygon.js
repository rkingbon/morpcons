/** @mc-source  Polygon: fewer ↔ more — a pentagon sprouts three new vertices and rounds out into an octagon while turning slightly. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, polar, resample } from '../shapes.js';

const ngon = (n, r) => Array.from({ length: n }, (_, i) => [...polar(12, 12.5, r, -90 + (i * 360) / n), 0]);
const OCT = ngon(8, 9.5);
const PENT = align(resample(ngon(5, 9.5), 8), OCT);

export default registerMorpCon(defineMorpCon({
  name: 'polygon',
  title: 'Polygon',
  category: 'geometry',
  tier: 'free',
  tags: ['polygon', 'sides', 'vertices', 'shape', 'ngon'],
  states: ['fewer', 'more'],
  duration: 600,
  parts: {
    shape: { d: blob(PENT), more: { d: blob(OCT) } },
  },
  timing: {
    shape: { span: 1, ease: 'outBack' },
  },
}));
