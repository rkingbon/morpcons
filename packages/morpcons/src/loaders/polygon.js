/** @mc-source  Polygon: a triangle turns into a square, then a pentagon, then back, rolling round as it gains sides. */
import { defineLoader, registerLoader } from '../loader.js';
import { polygon as closed, polar } from '../shapes.js';

const clamp = (t) => Math.max(0, Math.min(1, t));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const COUNT = 60; // divisible by 3, 4 and 5, so every corner lands on a sample

// COUNT points spaced evenly along a regular n-gon's perimeter, starting at its top corner.
function ngon(n, r) {
  const corners = Array.from({ length: n + 1 }, (_, i) => polar(12, 12, r, -90 + (360 * i) / n));
  const per = COUNT / n;
  return Array.from({ length: COUNT }, (_, i) => {
    const side = Math.floor(i / per);
    const t = (i % per) / per;
    const [a, b] = [corners[side], corners[side + 1]];
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  });
}

// resting shapes, and the turn at which each sits upright (flat-bottomed)
const stages = [
  { pts: ngon(3, 8.6), rot: 0 },
  { pts: ngon(4, 8.4), rot: 135 },
  { pts: ngon(5, 8.4), rot: 216 },
  { pts: ngon(3, 8.6), rot: 360 },
];

export default registerLoader(defineLoader({
  name: 'polygon',
  title: 'Polygon morph',
  category: 'shapes',
  tier: 'paid',
  tags: ['polygon', 'morph', 'triangle', 'square', 'pentagon', 'geometric', 'shape'],
  duration: 3000,
  still: 0.74,
  parts: { shape: { d: closed(...stages[0].pts) } },
  frame(p) {
    const i = Math.min(2, Math.floor(p * 3));
    const q = clamp((p * 3 - i - 0.28) / 0.72); // hold the shape, then morph to the next
    const k = ease(q);
    const A = stages[i];
    const B = stages[i + 1];
    const pts = A.pts.map(([x, y], j) => [x + (B.pts[j][0] - x) * k, y + (B.pts[j][1] - y) * k]);
    // the turn uses a gentler curve than the morph so the shape "rolls" into place
    const r = A.rot + (B.rot - A.rot) * (0.5 - 0.5 * Math.cos(Math.PI * q));
    return { shape: { d: closed(...pts), rotate: r } };
  },
}));
