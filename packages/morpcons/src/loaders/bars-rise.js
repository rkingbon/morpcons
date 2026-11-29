/** @mc-source  Bars rise: a bar chart builds column by column on its axis, then collapses together. */
import { defineLoader, registerLoader } from '../loader.js';
import { line, poly } from '../shapes.js';

const clamp = (t) => Math.max(0, Math.min(1, t));
const outBack = (t) => { const c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const inOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const BASE = 17.5;
const xs = [8, 11.5, 15, 18.5];
const tops = [6, 10, 8, 13]; // bar heights in px above the base
const STUB = 0.6;

export default registerLoader(defineLoader({
  name: 'bars-rise',
  title: 'Rising chart',
  category: 'bars',
  tier: 'paid',
  tags: ['bars', 'chart', 'graph', 'analytics', 'growth', 'stats', 'loading'],
  duration: 2000,
  still: 0.62,
  parts: {
    axis: { d: poly([4, 4], [4, 20], [21, 20]), opacity: 0.25 },
    ...Object.fromEntries(xs.map((x, i) => [`b${i}`, { d: line(x, BASE, x, BASE - STUB) }])),
  },
  frame(p) {
    const out = {};
    // all bars drop together at the end of the cycle
    const drop = inOut(clamp((p - 0.8) / 0.14));
    xs.forEach((x, i) => {
      const rise = outBack(clamp((p - 0.06 - i * 0.12) / 0.2));
      const h = STUB + (tops[i] - STUB) * rise * (1 - drop);
      out[`b${i}`] = { d: line(x, BASE, x, BASE - h) };
    });
    return out;
  },
}));
