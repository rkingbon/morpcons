/** @mc-source  Dots fade: three still dots brighten and dim one after another. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle } from '../shapes.js';

const xs = [5, 12, 19];
// Raised-cosine pulse over the first `w` of a cycle, 0 elsewhere (smooth at both ends).
const pulse = (q, w) => (q < w ? 0.5 - 0.5 * Math.cos((q / w) * 2 * Math.PI) : 0);

export default registerLoader(defineLoader({
  name: 'dots-fade',
  title: 'Fading dots',
  category: 'dots',
  tier: 'free',
  tags: ['dots', 'fade', 'ellipsis', 'pulse', 'loading', 'wait', 'typing'],
  duration: 1200,
  still: 0.3,
  parts: Object.fromEntries(xs.map((x, i) => [`d${i}`, { d: circle(x, 12, 1.6), fill: 1, opacity: 0.2 }])),
  frame(p) {
    const out = {};
    xs.forEach((_, i) => {
      const q = (p - i * 0.2 + 1) % 1;
      out[`d${i}`] = { opacity: 0.2 + 0.8 * pulse(q, 0.6) };
    });
    return out;
  },
}));
