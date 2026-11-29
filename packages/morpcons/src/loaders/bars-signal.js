/** @mc-source  Bars signal: four ascending signal bars light up one by one, then reset together. */
import { defineLoader, registerLoader } from '../loader.js';
import { line } from '../shapes.js';

const clamp = (t) => Math.max(0, Math.min(1, t));
const smooth = (t) => t * t * (3 - 2 * t);
const BASE = 19;
const bars = [
  { x: 5, h: 3 },
  { x: 9.67, h: 6.5 },
  { x: 14.33, h: 10 },
  { x: 19, h: 13.5 },
];

export default registerLoader(defineLoader({
  name: 'bars-signal',
  title: 'Signal bars',
  category: 'bars',
  tier: 'paid',
  tags: ['signal', 'wifi', 'network', 'connecting', 'cellular', 'strength', 'bars'],
  duration: 1800,
  still: 0.5,
  parts: Object.fromEntries(bars.map((b, i) => [`b${i}`, { d: line(b.x, BASE, b.x, BASE - b.h), opacity: 0.2 }])),
  frame(p) {
    const out = {};
    const reset = smooth(clamp((p - 0.82) / 0.14));
    bars.forEach((b, i) => {
      const on = smooth(clamp((p - 0.06 - i * 0.16) / 0.08));
      const k = on * (1 - reset);
      // lighting up also gives the bar a small upward kick that settles
      const kick = Math.sin(Math.PI * clamp((p - 0.06 - i * 0.16) / 0.16)) * 0.9 * (1 - reset);
      out[`b${i}`] = { d: line(b.x, BASE, b.x, BASE - b.h - kick), opacity: 0.2 + 0.8 * k };
    });
    return out;
  },
}));
