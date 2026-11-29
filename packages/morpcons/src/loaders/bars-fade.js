/** @mc-source  Bars fade: five equal bars; a glow travels across them from left to right. */
import { defineLoader, registerLoader } from '../loader.js';
import { line } from '../shapes.js';

const xs = [4, 8, 12, 16, 20];

export default registerLoader(defineLoader({
  name: 'bars-fade',
  title: 'Fading bars',
  category: 'bars',
  tier: 'paid',
  tags: ['bars', 'fade', 'opacity', 'sequence', 'scanner', 'loading'],
  duration: 1200,
  still: 0.3,
  parts: Object.fromEntries(xs.map((x, i) => [`b${i}`, { d: line(x, 7, x, 17) }])),
  frame(p) {
    const out = {};
    xs.forEach((_, i) => {
      // A soft, peaked bump of light passes each bar in turn; the gap after the
      // last bar lets the sweep breathe before it starts again.
      const c = 0.5 + 0.5 * Math.cos(2 * Math.PI * (p - i * 0.13));
      out[`b${i}`] = { opacity: 0.16 + 0.84 * Math.pow(c, 3) };
    });
    return out;
  },
}));
