/** @mc-source  Golden Ratio: rectangles ↔ spiral — nested squares subdivide the golden rectangle and a spiral arc sweeps through them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// golden rectangle 20 × 12.36 in local units, scaled into the box
const W = 20;
const H = 12.36;
const K = 19 / W;
const X0 = 2.5;
const Y0 = 12 - (H * K) / 2;
const n = (v) => Math.round(v * 1000) / 1000;
const P = (x, y) => [n(X0 + x * K), n(Y0 + y * K)];
const seg = (x1, y1, x2, y2) => line(...P(x1, y1), ...P(x2, y2));

const a = 12.36;
const b = W - a; // 7.64
const c = H - b; // 4.72
const e = b - c; // 2.92
// quarter arcs, one per square, clockwise
const arcTo = (r, x, y) => `A ${n(r * K)} ${n(r * K)} 0 0 1 ${P(x, y).join(' ')}`;
const SPIRAL = [
  `M ${P(0, H).join(' ')}`,
  arcTo(a, a, 0),
  arcTo(b, W, b),
  arcTo(c, W - c, H),
  arcTo(e, a, H - e),
].join(' ');

const sub = { draw: 0, opacity: 0, spiral: { draw: 1, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'golden-ratio',
  title: 'Golden Ratio',
  category: 'geometry',
  tier: 'paid',
  tags: ['golden ratio', 'fibonacci', 'proportion', 'composition', 'spiral'],
  states: ['rectangles', 'spiral'],
  duration: 900,
  parts: {
    frame: { d: rect(X0, Y0, W * K, H * K, 0.6) },
    s1: { d: seg(a, 0, a, H) },
    s2: { d: seg(a, b, W, b) },
    s3: { d: seg(W - c, b, W - c, H) },
    curl: { d: SPIRAL, ...sub },
  },
  timing: {
    curl: { delay: 0.1, span: 0.9, ease: 'inOut' },
  },
  transitions: {
    'spiral>rectangles': { curl: { delay: 0, span: 0.6 } },
  },
}));
