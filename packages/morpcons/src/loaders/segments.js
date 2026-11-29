/** @mc-source  Segments: a ring of four arcs steps round in quarter turns, its gaps opening as it moves and closing at rest. */
import { defineLoader, registerLoader } from '../loader.js';
import { arc } from '../shapes.js';

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default registerLoader(defineLoader({
  name: 'segments',
  title: 'Segments',
  category: 'spinners',
  tier: 'paid',
  tags: ['spinner', 'segments', 'ring', 'quarters', 'step', 'loading'],
  duration: 3600,
  still: 0.07,
  parts: Object.fromEntries([0, 1, 2, 3].map((i) => [`s${i}`, { d: arc(12, 12, 9, i * 90 - 30, i * 90 + 30) }])),
  frame(p) {
    // Four eased quarter-steps per cycle (one full turn, so every arc returns to its own start).
    const q = p * 4;
    const k = Math.floor(q);
    const t = q - k;
    const rot = 90 * (k + ease(t));
    const gap = 22 + 46 * Math.pow(Math.sin(Math.PI * t), 2);
    const span = 90 - gap;
    const out = {};
    for (let i = 0; i < 4; i++) {
      const c = -45 + i * 90 + rot;
      out[`s${i}`] = { d: arc(12, 12, 9, c - span / 2, c + span / 2) };
    }
    return out;
  },
}));
