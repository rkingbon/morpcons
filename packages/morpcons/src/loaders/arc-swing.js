/** @mc-source  Arc swing: an arc swings back and forth along its track like a pendulum, stretching up at each end of the swing. */
import { defineLoader, registerLoader } from '../loader.js';
import { arc, circle } from '../shapes.js';

const TAU = Math.PI * 2;

export default registerLoader(defineLoader({
  name: 'arc-swing',
  title: 'Arc swing',
  category: 'spinners',
  tier: 'paid',
  tags: ['spinner', 'pendulum', 'swing', 'arc', 'rock', 'loading'],
  duration: 1600,
  still: 0.2,
  parts: {
    track: { d: circle(12, 12, 9), opacity: 0.18 },
    arc: { d: arc(12, 12, 9, 60, 120) },
  },
  frame(p) {
    const s = Math.sin(TAU * p);
    const c = 90 + 95 * s;
    // The leading end overshoots at the extremes, so the arc stretches up the ring.
    const lead = 22 + 58 * s * s;
    const trail = 22 + 14 * s * s;
    const a0 = s >= 0 ? c - trail : c - lead;
    const a1 = s >= 0 ? c + lead : c + trail;
    return { arc: { d: arc(12, 12, 9, a0, a1) } };
  },
}));
