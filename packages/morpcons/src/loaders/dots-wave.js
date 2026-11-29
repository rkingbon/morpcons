/** @mc-source  Dots wave: five small dots ride a smooth travelling sine wave. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle } from '../shapes.js';

const xs = [4, 8, 12, 16, 20];
const TAU = 2 * Math.PI;

export default registerLoader(defineLoader({
  name: 'dots-wave',
  title: 'Dot wave',
  category: 'dots',
  tier: 'paid',
  tags: ['dots', 'wave', 'sine', 'flow', 'loading', 'ripple'],
  duration: 1300,
  still: 0.15,
  parts: Object.fromEntries(xs.map((x, i) => [`d${i}`, { d: circle(x, 12, 0.9), fill: 1 }])),
  frame(p) {
    const out = {};
    xs.forEach((_, i) => {
      // One full wavelength spans roughly the row, so the shape reads as a wave.
      const s = Math.sin(TAU * (p - i * 0.16));
      out[`d${i}`] = { y: -4 * s, opacity: 0.55 + 0.45 * (0.5 + 0.5 * s) };
    });
    return out;
  },
}));
