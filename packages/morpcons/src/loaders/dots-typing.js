/** @mc-source  Dots typing: a chat bubble with three dots hopping inside, like a typing indicator. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle } from '../shapes.js';

// Speech bubble with a small tail at the bottom left.
const bubble =
  'M 6.5 4 L 17.5 4 A 4 4 0 0 1 21.5 8 L 21.5 13.5 A 4 4 0 0 1 17.5 17.5 L 11 17.5 L 6.5 21 L 6.5 17.5 A 4 4 0 0 1 2.5 13.5 L 2.5 8 A 4 4 0 0 1 6.5 4 Z';
const xs = [7.5, 12, 16.5];
const CY = 11;

export default registerLoader(defineLoader({
  name: 'dots-typing',
  title: 'Typing bubble',
  category: 'dots',
  tier: 'paid',
  tags: ['dots', 'typing', 'chat', 'message', 'bubble', 'conversation', 'ellipsis'],
  duration: 1200,
  still: 0.12,
  parts: {
    bubble: { d: bubble },
    ...Object.fromEntries(xs.map((x, i) => [`d${i}`, { d: circle(x, CY, 1), fill: 1 }])),
  },
  frame(p) {
    const out = {};
    xs.forEach((_, i) => {
      const q = (p - i * 0.15 + 1) % 1;
      const hop = q < 0.4 ? Math.sin((q / 0.4) * Math.PI) : 0;
      out[`d${i}`] = { y: -1.8 * hop, opacity: 0.4 + 0.6 * hop };
    });
    return out;
  },
}));
