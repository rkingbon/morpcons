/** @mc-source  Square morph: a rounded square turns a quarter and melts into a circle, then back, four beats per cycle. */
import { defineLoader, registerLoader } from '../loader.js';
import { rect } from '../shapes.js';

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (t) => Math.max(0, Math.min(1, t));
// side and corner radius for the square and the circle (the circle is a touch
// larger so both read as the same visual weight)
const SQ = { s: 11.5, r: 2 };
const CI = { s: 13, r: 6.5 };

export default registerLoader(defineLoader({
  name: 'square-morph',
  title: 'Square morph',
  category: 'shapes',
  tier: 'free',
  tags: ['square', 'circle', 'morph', 'shape', 'rotate', 'loading'],
  duration: 2400,
  still: 0.09,
  parts: { shape: { d: rect(6.25, 6.25, 11.5, 11.5, 2) } },
  frame(p) {
    // four beats: square → circle → square → circle → square; each beat turns 90°
    const beat = Math.min(3, Math.floor(p * 4));
    const local = clamp((p * 4 - beat) / 0.8); // move for 80% of the beat, rest for 20%
    const k = ease(local);
    const toCircle = beat % 2 === 0;
    const m = toCircle ? k : 1 - k;
    const s = SQ.s + (CI.s - SQ.s) * m;
    const r = SQ.r + (CI.r - SQ.r) * m;
    return { shape: { d: rect(12 - s / 2, 12 - s / 2, s, s, r), rotate: 90 * (beat + k) } };
  },
}));
