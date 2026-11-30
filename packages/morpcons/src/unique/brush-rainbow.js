/** @mc-source  Brush → Rainbow — the handle sweeps over into an arc, the bristles puff into a cloud and the rainbow paints itself in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, polar } from '../shapes.js';

const C = [12.8, 18];
const arcPts = (r, a0, n = 5) => Array.from({ length: n }, (_, i) => polar(...C, r, a0 + ((360 - a0) * i) / (n - 1)));
const along = (a, b, n = 5) => Array.from({ length: n }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / (n - 1), a[1] + ((b[1] - a[1]) * i) / (n - 1)]);
const open = { closed: false };

// Bristles: a teardrop pointing down-left, 9 points from the tip. Cloud: same 9 points.
const bristles = [[3.2, 20.8, 0], [3.6, 18.4], [5, 16.2], [6.8, 14.4], [8.6, 12.8], [9.6, 12.2, 0.3], [11.8, 14.4, 0.3], [11.2, 15.6], [7.8, 18.8]];
const cloud = [[4, 20.4, 0.3], [2.4, 18.2], [3.8, 15.8], [5.6, 15.8, 0.2], [7.2, 13.6], [9.8, 13.8], [10.8, 15.8, 0.2], [12.4, 18.2], [11, 20.4, 0.3]];

export default registerMorpCon(defineMorpCon({
  name: 'brush-rainbow',
  title: 'Brush to Rainbow',
  category: 'lifestyle',
  tier: 'paid',
  tags: ['brush', 'paint', 'rainbow', 'art', 'creative', 'color', 'design', 'pride', 'imagination'],
  states: ['brush', 'rainbow'],
  duration: 760,
  parts: {
    handle: { d: blob(along([13.6, 10.4], [20, 4]), open), rainbow: { d: blob(arcPts(8.6, 208), open) } },
    ferrule: { d: blob(along([10.8, 10.6], [13.4, 13.2]), open), rainbow: { d: blob(arcPts(5.8, 222), open) } },
    inner: { d: blob(arcPts(3, 246), open), draw: 0, rainbow: { draw: 1 } },
    tip: { d: blob(bristles), rainbow: { d: blob(cloud) } },
  },
  transitions: {
    'brush>rainbow': {
      handle: { span: 0.75, ease: 'inOut' },
      ferrule: { delay: 0.1, span: 0.7, ease: 'inOut' },
      tip: { delay: 0.15, span: 0.7, ease: 'spring' },
      inner: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'rainbow>brush': {
      inner: { span: 0.25 },
      ferrule: { delay: 0.1, span: 0.7, ease: 'inOut' },
      handle: { delay: 0.15, span: 0.75, ease: 'inOut' },
      tip: { span: 0.7, ease: 'inOut' },
    },
  },
}));
