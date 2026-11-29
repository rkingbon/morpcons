/** @mc-source  Infinity: a stroke glides endlessly around a lemniscate, speeding through the crossing. */
import { defineLoader, registerLoader } from '../loader.js';

const f = (n) => String(Math.round(n * 1000) / 1000);
const TAU = Math.PI * 2;
const A = 9.6;
const SY = 1.4; // a little taller than Bernoulli's curve so the loops read at small sizes

// Lemniscate of Bernoulli sampled evenly in t, smoothed into cubic Béziers (Catmull-Rom).
function lemniscate(n = 28) {
  const pts = Array.from({ length: n }, (_, i) => {
    const t = (i / n) * TAU;
    const k = 1 + Math.sin(t) ** 2;
    return [12 + (A * Math.cos(t)) / k, 12 + (SY * A * Math.sin(t) * Math.cos(t)) / k];
  });
  let d = `M ${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + ' Z';
}
const PATH = lemniscate();

export default registerLoader(defineLoader({
  name: 'infinity',
  title: 'Infinity',
  category: 'shapes',
  tier: 'paid',
  tags: ['infinity', 'loop', 'lemniscate', 'figure eight', 'endless', 'loading'],
  duration: 2000,
  still: 0.12,
  parts: {
    track: { d: PATH, opacity: 0.18 },
    trail: { d: PATH },
  },
  frame(p) {
    // the crossing sits at 1/4 and 3/4 of the path: be quickest there
    const head = p + (0.32 / (4 * Math.PI)) * Math.sin(4 * Math.PI * p - Math.PI);
    // longest while racing through the middle, shortest out on the loops
    const draw = 0.22 + 0.08 * Math.cos(4 * Math.PI * p - Math.PI);
    return { trail: { offset: head - draw, draw } };
  },
}));
