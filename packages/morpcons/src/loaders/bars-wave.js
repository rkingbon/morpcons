/** @mc-source  Bars wave: five bars rise and fall in a travelling wave. */
import { defineLoader, registerLoader } from '../loader.js';
import { line } from '../shapes.js';

const xs = [4, 8, 12, 16, 20];

export default registerLoader(defineLoader({
  name: 'bars-wave',
  title: 'Bar wave',
  category: 'bars',
  tier: 'free',
  tags: ['bars', 'wave', 'equalizer', 'audio', 'loading'],
  duration: 1000,
  still: 0.2,
  parts: Object.fromEntries(xs.map((x, i) => [`b${i}`, { d: line(x, 9, x, 15) }])),
  frame(p) {
    const out = {};
    xs.forEach((x, i) => {
      // Half-height of each bar follows a sine wave, shifted per bar. The path itself
      // changes, so the stroke width stays constant (unlike scaling).
      const h = 2 + 5.5 * (0.5 + 0.5 * Math.sin(2 * Math.PI * (p - i * 0.12)));
      out[`b${i}`] = { d: line(x, 12 - h, x, 12 + h) };
    });
    return out;
  },
}));
