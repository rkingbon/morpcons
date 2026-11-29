/** @mc-source  Bars stripes: diagonal candy stripes slide endlessly through a rounded progress capsule. */
import { defineLoader, registerLoader } from '../loader.js';
import { line, rect } from '../shapes.js';

const clamp = (t) => Math.max(0, Math.min(1, t));
const GAP = 4.2; // stripe spacing
const N = 5; // stripes in the loop (N * GAP wider than the window, so wraps are hidden)
const LEFT = 6.6; // visible window inside the capsule
const RIGHT = 17.4;
const TOP = 9.9;
const BOT = 14.1;
const SLANT = 2.6; // horizontal run of each stripe from bottom to top

// Clip the stripe (x, BOT) → (x + SLANT, TOP) to LEFT ≤ x ≤ RIGHT.
function stripe(x) {
  const t0 = clamp((LEFT - x) / SLANT);
  const t1 = Math.max(t0, clamp((RIGHT - x) / SLANT));
  const P = (t) => [x + SLANT * t, BOT + (TOP - BOT) * t];
  const [ax, ay] = P(t0);
  const [bx, by] = P(t1);
  const len = Math.hypot(bx - ax, by - ay);
  return { d: line(ax, ay, bx, by), opacity: clamp(len / 1.6) };
}

export default registerLoader(defineLoader({
  name: 'bars-stripes',
  title: 'Striped bar',
  category: 'bars',
  tier: 'paid',
  tags: ['progress', 'stripes', 'barber', 'capsule', 'candy', 'loading'],
  duration: 3400,
  still: 0.4,
  parts: {
    shell: { d: rect(2, 6.5, 20, 11, 5.5) },
    ...Object.fromEntries(Array.from({ length: N }, (_, i) => [`s${i}`, { d: line(LEFT, 12, LEFT, 12), opacity: 0 }])),
  },
  frame(p) {
    const out = {};
    for (let i = 0; i < N; i++) {
      // each stripe travels the whole ring once per cycle; it wraps while hidden
      const u = ((i + N * p) * GAP) % (N * GAP);
      out[`s${i}`] = stripe(LEFT - SLANT - 1 + u);
    }
    return out;
  },
}));
