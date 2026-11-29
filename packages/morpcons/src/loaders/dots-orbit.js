/** @mc-source  Dots orbit: three dots circle the centre, bunching up and spreading apart. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle, polar } from '../shapes.js';

const R = 7;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
// Mostly eased, partly linear: the dots never fully stop, and never fully overlap.
const travel = (q) => 0.45 * ease(q) + 0.55 * q;

export default registerLoader(defineLoader({
  name: 'dots-orbit',
  title: 'Orbiting dots',
  category: 'dots',
  tier: 'paid',
  tags: ['dots', 'orbit', 'spinner', 'circle', 'rotate', 'loading'],
  duration: 1600,
  still: 0.55,
  parts: Object.fromEntries([0, 1, 2].map((i) => [`d${i}`, { d: circle(12, 3, 1.4), fill: 1 }])),
  frame(p) {
    const out = {};
    [0, 1, 2].forEach((i) => {
      const q = (p - i * 0.2 + 1) % 1;
      const [x, y] = polar(12, 12, R, -90 + 360 * travel(q));
      out[`d${i}`] = { d: circle(x, y, 1.4), opacity: 1 - i * 0.2 };
    });
    return out;
  },
}));
