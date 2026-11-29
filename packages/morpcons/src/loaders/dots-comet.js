/** @mc-source  Dots comet: a dot races round a circle trailing a fading tail of smaller dots. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle, polar } from '../shapes.js';

const R = 7;
const TAIL = 6;
const TAU = 2 * Math.PI;
// Slight surge and drift in speed; the tail stretches when it speeds up.
const angle = (p) => -90 + 360 * (p + 0.03 * Math.sin(TAU * p));

export default registerLoader(defineLoader({
  name: 'dots-comet',
  title: 'Dot comet',
  category: 'dots',
  tier: 'paid',
  tags: ['dots', 'comet', 'trail', 'spinner', 'orbit', 'loading'],
  duration: 1200,
  still: 0.3,
  parts: Object.fromEntries(Array.from({ length: TAIL + 1 }, (_, k) => [`d${k}`, { d: circle(12, 3, 1), fill: 1 }])),
  frame(p) {
    const out = {};
    for (let k = 0; k <= TAIL; k++) {
      const [x, y] = polar(12, 12, R, angle(p - k * 0.05));
      const f = 1 - k / (TAIL + 1);
      out[`d${k}`] = { d: circle(x, y, 0.3 + 1.4 * f), opacity: k === 0 ? 1 : 0.15 + 0.6 * f * f };
    }
    return out;
  },
}));
