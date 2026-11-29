/** @mc-source  Half ring: a semicircle sweeps round in eased half turns, stretching as it moves and settling between. */
import { defineLoader, registerLoader } from '../loader.js';
import { arc, circle } from '../shapes.js';

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default registerLoader(defineLoader({
  name: 'half-ring',
  title: 'Half ring',
  category: 'spinners',
  tier: 'paid',
  tags: ['spinner', 'semicircle', 'half', 'ring', 'ease', 'loading'],
  duration: 1800,
  still: 0.3,
  parts: {
    track: { d: circle(12, 12, 9), opacity: 0.18 },
    arc: { d: arc(12, 12, 9, -180, 0) },
  },
  frame(p) {
    // Two half turns per cycle, each eased in and out so the arc briefly rests.
    const q = p * 2;
    const k = Math.floor(q);
    const t = q - k;
    const c = -90 + 180 * (k + ease(t));
    const span = 170 + 50 * Math.sin(Math.PI * t);
    return { arc: { d: arc(12, 12, 9, c - span / 2, c + span / 2) } };
  },
}));
