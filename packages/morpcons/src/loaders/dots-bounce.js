/** @mc-source  Dots bounce: three dots hop one after another. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle } from '../shapes.js';

const xs = [5, 12, 19];

export default registerLoader(defineLoader({
  name: 'dots-bounce',
  title: 'Bouncing dots',
  category: 'dots',
  tier: 'free',
  tags: ['dots', 'bounce', 'typing', 'ellipsis', 'loading', 'wait'],
  duration: 1100,
  still: 0.1,
  parts: Object.fromEntries(xs.map((x, i) => [`d${i}`, { d: circle(x, 14, 1.6), fill: 1 }])),
  frame(p) {
    const out = {};
    xs.forEach((_, i) => {
      // Each dot hops during its own slice of the cycle, then rests.
      const q = (p - i * 0.14 + 1) % 1;
      const hop = q < 0.42 ? Math.sin((q / 0.42) * Math.PI) : 0;
      out[`d${i}`] = { y: -5 * hop, opacity: 0.45 + 0.55 * hop };
    });
    return out;
  },
}));
