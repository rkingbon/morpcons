/** @mc-source  Topo Map: flat ↔ raised — the nested contour rings lift and stack upward into a layered hill. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

// irregular contour: radius wobble per point keeps the hand-drawn topo feel in both states
const WOB = [1, 0.92, 1.04, 0.95, 1.06, 0.9, 1.02, 0.96];
const ring = (cx, cy, rx, ry) => blob(WOB.map((w, i) => {
  const a = (-90 + i * 45) * Math.PI / 180;
  return [cx + rx * w * Math.cos(a), cy + ry * w * Math.sin(a)];
}));

export default registerMorpCon(defineMorpCon({
  name: 'topo-map',
  title: 'Topo Map',
  category: 'maps',
  tier: 'paid',
  tags: ['topographic', 'contour', 'terrain', 'relief', 'hiking'],
  states: ['flat', 'raised'],
  duration: 620,
  parts: {
    outer: { d: ring(12, 12, 9.5, 8.5), raised: { d: ring(12, 16.5, 9.5, 3.8) } },
    middle: { d: ring(12.5, 12.3, 6, 5.2), raised: { d: ring(12, 11.5, 6.5, 2.8) } },
    inner: { d: ring(13, 12.5, 2.4, 2), raised: { d: ring(12, 6.8, 3.2, 1.6) } },
  },
  transitions: {
    'flat>raised': { outer: { span: 0.7, ease: 'outBack' }, middle: { delay: 0.12, span: 0.75, ease: 'outBack' }, inner: { delay: 0.24, span: 0.76, ease: 'outBack' } },
    'raised>flat': { inner: { span: 0.7 }, middle: { delay: 0.12, span: 0.75 }, outer: { delay: 0.24, span: 0.76 } },
  },
}));
