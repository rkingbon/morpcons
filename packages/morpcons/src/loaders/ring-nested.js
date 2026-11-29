/** @mc-source  Nested rings: an outer arc turns clockwise while an inner arc spins back twice as fast. */
import { defineLoader, registerLoader } from '../loader.js';
import { arc, circle } from '../shapes.js';

const TAU = Math.PI * 2;

export default registerLoader(defineLoader({
  name: 'ring-nested',
  title: 'Nested rings',
  category: 'spinners',
  tier: 'paid',
  tags: ['spinner', 'ring', 'concentric', 'nested', 'counter-rotate', 'loading'],
  duration: 1800,
  still: 0.15,
  parts: {
    outerTrack: { d: circle(12, 12, 9), opacity: 0.16 },
    innerTrack: { d: circle(12, 12, 5), opacity: 0.16 },
    outer: { d: arc(12, 12, 9, -90, 30) },
    inner: { d: arc(12, 12, 5, 90, 230) },
  },
  frame(p) {
    // Lengths breathe slightly, out of step with each other.
    const so = 110 + 30 * Math.sin(TAU * p);
    const si = 130 - 30 * Math.sin(TAU * p);
    const co = -30 + 360 * p;
    const ci = 160 - 720 * p;
    return {
      outer: { d: arc(12, 12, 9, co - so / 2, co + so / 2) },
      inner: { d: arc(12, 12, 5, ci - si / 2, ci + si / 2) },
    };
  },
}));
