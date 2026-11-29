/** @mc-source  Pinwheel: three curved blades spin in surges, pulling ahead then easing off every third of a turn. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle, polar } from '../shapes.js';

const f = (n) => String(Math.round(n * 1000) / 1000);

/** A curved blade from near the hub out to the rim, bending clockwise. */
function blade(deg) {
  const [x0, y0] = polar(12, 12, 2.6, deg);
  const [x1, y1] = polar(12, 12, 9, deg + 75);
  return `M ${f(x0)} ${f(y0)} A 6 6 0 0 1 ${f(x1)} ${f(y1)}`;
}

export default registerLoader(defineLoader({
  name: 'pinwheel',
  title: 'Pinwheel',
  category: 'spinners',
  tier: 'paid',
  tags: ['spinner', 'pinwheel', 'blades', 'fan', 'swirl', 'loading'],
  duration: 1500,
  still: 0.1,
  parts: {
    hub: { d: circle(12, 12, 0.8), fill: 1 },
    b0: { d: blade(-90) },
    b1: { d: blade(30) },
    b2: { d: blade(150) },
  },
  frame(p) {
    // One turn per cycle with a surge per blade: nearly pauses at p = 0, 1/3, 2/3.
    const rot = p * 360 - (54 / Math.PI) * Math.sin(6 * Math.PI * p);
    return { b0: { rotate: rot }, b1: { rotate: rot }, b2: { rotate: rot } };
  },
}));
