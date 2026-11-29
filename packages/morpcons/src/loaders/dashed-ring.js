/** @mc-source  Dashed ring: ten dashes turn as a ring while two swells travel through them, stretching and shrinking each dash. */
import { defineLoader, registerLoader } from '../loader.js';
import { arc } from '../shapes.js';

const N = 10;
const STEP = 360 / N;

export default registerLoader(defineLoader({
  name: 'dashed-ring',
  title: 'Dashed ring',
  category: 'spinners',
  tier: 'paid',
  tags: ['spinner', 'dashed', 'ring', 'wave', 'dashes', 'loading'],
  duration: 2000,
  still: 0.1,
  parts: Object.fromEntries(Array.from({ length: N }, (_, i) => [`d${i}`, { d: arc(12, 12, 9, i * STEP - 6, i * STEP + 6) }])),
  frame(p) {
    const out = {};
    for (let i = 0; i < N; i++) {
      // Two crests around the ring; each dash breathes between a dot and a long dash.
      const w = 0.5 + 0.5 * Math.cos(2 * Math.PI * (p - (2 * i) / N));
      const span = 1 + 19 * w * w;
      const c = -90 + i * STEP;
      out[`d${i}`] = { d: arc(12, 12, 9, c - span / 2, c + span / 2), rotate: p * 360, opacity: 0.45 + 0.55 * w };
    }
    return out;
  },
}));
