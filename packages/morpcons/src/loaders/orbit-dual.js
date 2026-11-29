/** @mc-source  Dual orbit: an inner dot laps its track twice for every lap of the outer dot. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle } from '../shapes.js';

export default registerLoader(defineLoader({
  name: 'orbit-dual',
  title: 'Dual orbit',
  category: 'orbit',
  tier: 'paid',
  tags: ['orbit', 'planets', 'double', 'concentric', 'space', 'loading'],
  duration: 2400,
  still: 0.1,
  parts: {
    outerTrack: { d: circle(12, 12, 8.5), opacity: 0.2 },
    innerTrack: { d: circle(12, 12, 4.5), opacity: 0.2 },
    outer: { d: circle(12, 3.5, 1.6), fill: 1 },
    inner: { d: circle(12, 16.5, 1.3), fill: 1 },
  },
  frame(p) {
    return {
      outer: { rotate: p * 360 },
      inner: { rotate: p * 720 },
    };
  },
}));
