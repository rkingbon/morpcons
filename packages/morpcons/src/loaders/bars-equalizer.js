/** @mc-source  Bars equalizer: four bars dance on a baseline with lively, never-repeating-looking levels. */
import { defineLoader, registerLoader } from '../loader.js';
import { line } from '../shapes.js';

const TAU = Math.PI * 2;
const BASE = 19;
const xs = [6, 10, 14, 18];
// Integer frequencies keep each bar periodic in the cycle; mixed phases make it feel random.
const voices = [
  [[1, 0.0, 0.26], [3, 0.35, 0.16], [5, 0.7, 0.08]],
  [[2, 0.55, 0.24], [3, 0.1, 0.14], [1, 0.8, 0.12]],
  [[1, 0.45, 0.22], [4, 0.2, 0.15], [2, 0.9, 0.1]],
  [[3, 0.75, 0.24], [1, 0.3, 0.16], [5, 0.15, 0.07]],
];
const clamp = (t) => Math.max(0, Math.min(1, t));

export default registerLoader(defineLoader({
  name: 'bars-equalizer',
  title: 'Equalizer',
  category: 'bars',
  tier: 'paid',
  tags: ['equalizer', 'audio', 'music', 'sound', 'playing', 'bars', 'spectrum'],
  duration: 2600,
  still: 0.15,
  parts: Object.fromEntries(xs.map((x, i) => [`b${i}`, { d: line(x, BASE, x, BASE - 6) }])),
  frame(p) {
    const out = {};
    xs.forEach((x, i) => {
      let v = 0.5;
      for (const [f, ph, a] of voices[i]) v += a * Math.sin(TAU * (f * p + ph));
      const h = 1.5 + 13 * clamp(v);
      out[`b${i}`] = { d: line(x, BASE, x, BASE - h) };
    });
    return out;
  },
}));
