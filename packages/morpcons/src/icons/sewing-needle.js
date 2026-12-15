/** @mc-source  Sewing Needle: idle ↔ stitching — the needle dips, its loose thread pulls taut along the fabric and stitches dash out behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts, line } from '../shapes.js';

// Needle on the 45° diagonal: sharp tip top-right, oval eye bottom-left.
const r3 = (n) => Math.round(n * 1000) / 1000;
const EYE = [5.5, 15.5];
const eye = ellipsePts(0, 0, 3, 1.8, 8).map(([x, y]) => {
  const c = Math.SQRT1_2;
  return [r3(EYE[0] + x * c + y * c), r3(EYE[1] - x * c + y * c)];
});
const D = 1.2; // dip while stitching
const open = (pts) => blob(pts, { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'sewing-needle',
  title: 'Sewing Needle',
  category: 'creative',
  tier: 'paid',
  tags: ['sewing', 'needle', 'thread', 'stitch', 'craft'],
  states: ['idle', 'stitching'],
  duration: 600,
  parts: {
    shaft: { d: line(7.6, 13.4, 18.5, 2.5), stitching: { x: D, y: D } },
    eye: { d: blob(eye), stitching: { x: D, y: D } },
    thread: {
      d: open([[5.5, 15.5], [8, 17.5], [10.5, 19.5], [13.5, 19.5]]),
      stitching: { d: open([[5.5 + D, 15.5 + D], [8, 19], [9.5, 20.5], [11, 20.5]]) },
    },
    s1: { d: line(14.5, 20.5, 14.5, 20.5), opacity: 0, stitching: { d: line(13.5, 20.5, 16, 20.5), opacity: 1 } },
    s2: { d: line(20, 20.5, 20, 20.5), opacity: 0, stitching: { d: line(18.5, 20.5, 21, 20.5), opacity: 1 } },
  },
  loops: {
    stitching: (t) => {
      const s = Math.sin(t / 220) * 0.5;
      return { shaft: { x: s, y: s }, eye: { x: s, y: s } };
    },
  },
  transitions: {
    'idle>stitching': {
      shaft: { span: 0.5, ease: 'inOut' },
      eye: { span: 0.5, ease: 'inOut' },
      thread: { delay: 0.1, span: 0.65, ease: 'inOut' },
      s1: { delay: 0.45, span: 0.35, ease: 'outBack' },
      s2: { delay: 0.6, span: 0.35, ease: 'outBack' },
    },
    'stitching>idle': {
      s2: { span: 0.35 },
      s1: { delay: 0.1, span: 0.35 },
      thread: { delay: 0.2, span: 0.8 },
      shaft: { delay: 0.3, span: 0.7, ease: 'outBack' },
      eye: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
