/** @mc-source  Dual ring: two opposite arcs turn together, racing when short and easing off as they stretch. */
import { defineLoader, registerLoader } from '../loader.js';
import { arc } from '../shapes.js';

const TAU = Math.PI * 2;

export default registerLoader(defineLoader({
  name: 'ring-dual',
  title: 'Dual ring',
  category: 'spinners',
  tier: 'paid',
  tags: ['spinner', 'ring', 'arc', 'double', 'circle', 'loading'],
  duration: 1600,
  still: 0.2,
  parts: {
    a: { d: arc(12, 12, 9, -30, 30) },
    b: { d: arc(12, 12, 9, 150, 210) },
  },
  frame(p) {
    // Two breaths per turn; rotation speeds up while the arcs are short.
    const breath = 0.5 - 0.5 * Math.cos(TAU * 2 * p);
    const span = 28 + 92 * breath;
    const c = -90 + 360 * p + 24 * Math.sin(TAU * 2 * p);
    return {
      a: { d: arc(12, 12, 9, c - span / 2, c + span / 2) },
      b: { d: arc(12, 12, 9, c + 180 - span / 2, c + 180 + span / 2) },
    };
  },
}));
