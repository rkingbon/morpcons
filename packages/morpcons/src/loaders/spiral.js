/** @mc-source  Spiral: a faint spiral turns while a bright stroke unrolls from its center to its rim. */
import { defineLoader, registerLoader } from '../loader.js';
import { poly } from '../shapes.js';

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (t) => Math.max(0, Math.min(1, t));

// Archimedean spiral, 1.75 turns from r = 1 to r = 9.
const TURNS = 1.75;
const pts = [];
for (let i = 0; i <= 84; i++) {
  const t = i / 84;
  const a = -Math.PI / 2 + t * TURNS * 2 * Math.PI;
  const r = 1 + 8 * t;
  pts.push([12 + r * Math.cos(a), 12 + r * Math.sin(a)]);
}
const SPIRAL = poly(...pts);

export default registerLoader(defineLoader({
  name: 'spiral',
  title: 'Spiral',
  category: 'spinners',
  tier: 'paid',
  tags: ['spinner', 'spiral', 'swirl', 'hypnotic', 'vortex', 'loading'],
  duration: 2000,
  still: 0.4,
  parts: {
    track: { d: SPIRAL, opacity: 0.2 },
    glow: { d: SPIRAL, draw: 0.3 },
  },
  frame(p) {
    // Head races outward first, then the tail follows it off the rim.
    const head = ease(clamp(p * 1.7));
    const tail = ease(clamp(p * 1.7 - 0.7));
    const rot = p * 360;
    return {
      track: { rotate: rot },
      glow: { rotate: rot, draw: Math.max(0, head - tail), offset: tail },
    };
  },
}));
