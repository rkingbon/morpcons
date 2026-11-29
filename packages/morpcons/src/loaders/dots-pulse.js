/** @mc-source  Dots pulse: three dots swell and shrink in sequence. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle } from '../shapes.js';

const xs = [5.5, 12, 18.5];
const pulse = (q, w) => (q < w ? 0.5 - 0.5 * Math.cos((q / w) * 2 * Math.PI) : 0);

export default registerLoader(defineLoader({
  name: 'dots-pulse',
  title: 'Pulsing dots',
  category: 'dots',
  tier: 'paid',
  tags: ['dots', 'pulse', 'grow', 'scale', 'loading', 'ellipsis'],
  duration: 1200,
  still: 0.3,
  parts: Object.fromEntries(xs.map((x, i) => [`d${i}`, { d: circle(x, 12, 0.7), fill: 1 }])),
  frame(p) {
    const out = {};
    xs.forEach((x, i) => {
      const q = (p - i * 0.17 + 1) % 1;
      const w = pulse(q, 0.55);
      // Radius changes the path, so the dot's outline weight stays constant.
      out[`d${i}`] = { d: circle(x, 12, 0.5 + 1.5 * w), opacity: 0.45 + 0.55 * w };
    });
    return out;
  },
}));
