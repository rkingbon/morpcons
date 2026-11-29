/** @mc-source  Chase square: a stroke chases itself round a rounded square, stretching out and catching up. */
import { defineLoader, registerLoader } from '../loader.js';
import { rect } from '../shapes.js';

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (t) => Math.max(0, Math.min(1, t));
const SQUARE = rect(3.5, 3.5, 17, 17, 4.5);

export default registerLoader(defineLoader({
  name: 'chase-square',
  title: 'Chase square',
  category: 'spinners',
  tier: 'paid',
  tags: ['spinner', 'square', 'chase', 'rounded', 'track', 'loading'],
  duration: 1600,
  still: 0.35,
  parts: {
    track: { d: SQUARE, opacity: 0.18 },
    seg: { d: SQUARE },
  },
  frame(p) {
    const head = ease(clamp(p * 2)) * 0.6;
    const tail = ease(clamp(p * 2 - 1)) * 0.6;
    // Head stretches ahead, then the tail catches up; the whole chase advances one lap per cycle.
    return { seg: { draw: 0.07 + head - tail, offset: tail + p * 0.4 } };
  },
}));
