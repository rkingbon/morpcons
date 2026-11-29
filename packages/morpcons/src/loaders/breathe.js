/** @mc-source  Breathe: a ring slowly expands and contracts, the core following a beat behind. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle } from '../shapes.js';

const TAU = 2 * Math.PI;
// 0 → 1 → 0 over a cycle, eased like an inhale and exhale.
const breath = (p) => 0.5 - 0.5 * Math.cos(TAU * p);

export default registerLoader(defineLoader({
  name: 'breathe',
  title: 'Breathe',
  category: 'pulse',
  tier: 'paid',
  tags: ['breathe', 'calm', 'meditation', 'relax', 'pulse', 'mindful', 'wellness'],
  duration: 3200,
  still: 0.4,
  parts: {
    outer: { d: circle(12, 12, 7) },
    inner: { d: circle(12, 12, 3), fill: 1, opacity: 0.5 },
  },
  frame(p) {
    const a = breath(p);
    const b = breath(p - 0.14);
    return {
      outer: { d: circle(12, 12, 5.2 + 3.6 * a), opacity: 0.45 + 0.55 * a },
      inner: { d: circle(12, 12, 1.4 + 2 * b), opacity: 0.35 + 0.35 * b },
    };
  },
}));
