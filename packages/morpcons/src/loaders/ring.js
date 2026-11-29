/** @mc-source  Ring: an arc chases itself around a faint track, growing and shrinking. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle } from '../shapes.js';

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (t) => Math.max(0, Math.min(1, t));

export default registerLoader(defineLoader({
  name: 'ring',
  title: 'Ring',
  category: 'spinners',
  tier: 'free',
  tags: ['spinner', 'circle', 'arc', 'material', 'loading', 'progress'],
  duration: 1400,
  still: 0.35,
  parts: {
    track: { d: circle(12, 12, 9), opacity: 0.18 },
    arc: { d: circle(12, 12, 9) },
  },
  frame(p) {
    const head = ease(clamp(p * 2)) * 0.72;
    const tail = ease(clamp(p * 2 - 1)) * 0.72;
    return {
      // The head races ahead, then the tail catches up; the whole thing turns once per cycle.
      arc: { draw: 0.06 + head - tail, offset: tail + p * 0.28, rotate: p * 360 },
    };
  },
}));
