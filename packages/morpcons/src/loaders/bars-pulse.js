/** @mc-source  Bars pulse: three bars spring open from the centre line one after another, then settle back. */
import { defineLoader, registerLoader } from '../loader.js';
import { line } from '../shapes.js';

const clamp = (t) => Math.max(0, Math.min(1, t));
// Overshooting ease-out (springy) and a plain ease-in for the fall.
const outBack = (t) => { const c = 2.2; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const inCubic = (t) => t * t * t;
const xs = [7, 12, 17];
const LOW = 1.5;
const HIGH = 7;

export default registerLoader(defineLoader({
  name: 'bars-pulse',
  title: 'Pulsing bars',
  category: 'bars',
  tier: 'paid',
  tags: ['bars', 'pulse', 'spring', 'bounce', 'audio', 'loading'],
  duration: 1300,
  still: 0.36,
  parts: Object.fromEntries(xs.map((x, i) => [`b${i}`, { d: line(x, 12 - LOW, x, 12 + LOW), opacity: 0.5 }])),
  frame(p) {
    const out = {};
    xs.forEach((x, i) => {
      const q = (p - i * 0.12 + 1) % 1;
      // spring open over 0–0.34, hold, sink back over 0.5–0.72, rest.
      const up = outBack(clamp(q / 0.34));
      const down = inCubic(clamp((q - 0.5) / 0.22));
      const k = q < 0.5 ? up : 1 - down;
      const h = LOW + (HIGH - LOW) * k;
      out[`b${i}`] = { d: line(x, 12 - h, x, 12 + h), opacity: 0.45 + 0.55 * clamp(k) };
    });
    return out;
  },
}));
