/** @mc-source  Ripple: three rings spread out from the centre and fade, one after another. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle } from '../shapes.js';

const N = 3;
const outQuad = (t) => 1 - (1 - t) * (1 - t);

export default registerLoader(defineLoader({
  name: 'ripple',
  title: 'Ripple',
  category: 'pulse',
  tier: 'free',
  tags: ['ripple', 'rings', 'wave', 'pulse', 'water', 'expand', 'loading'],
  duration: 1800,
  still: 0.2,
  parts: Object.fromEntries(Array.from({ length: N }, (_, i) => [`r${i}`, { d: circle(12, 12, 1) }])),
  frame(p) {
    const out = {};
    for (let i = 0; i < N; i++) {
      const t = (p + i / N) % 1;
      // Quick fade-in at birth, long fade-out as the ring grows.
      const opacity = Math.min(1, t * 8) * Math.pow(1 - t, 1.4);
      out[`r${i}`] = { d: circle(12, 12, 0.8 + 8.6 * outQuad(t)), opacity };
    }
    return out;
  },
}));
