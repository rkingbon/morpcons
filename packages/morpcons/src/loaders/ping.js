/** @mc-source  Ping: a solid dot sends out a ring that spreads and fades; the dot gently pulses. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle } from '../shapes.js';

const TAU = 2 * Math.PI;
const outCubic = (t) => 1 - Math.pow(1 - t, 3);
const SPAN = 0.75; // part of the cycle the ring is travelling

export default registerLoader(defineLoader({
  name: 'ping',
  title: 'Ping',
  category: 'pulse',
  tier: 'free',
  tags: ['ping', 'pulse', 'notification', 'live', 'beacon', 'status', 'online'],
  duration: 1600,
  still: 0.25,
  parts: {
    ring: { d: circle(12, 12, 2.5) },
    dot: { d: circle(12, 12, 2.2), fill: 1 },
  },
  frame(p) {
    const t = Math.min(1, p / SPAN);
    // Dot swells just before each ping (p → 1) and settles as the ring leaves.
    const swell = 0.5 + 0.5 * Math.cos(TAU * (p + 0.12));
    return {
      ring: { d: circle(12, 12, 2.4 + 6.8 * outCubic(t)), opacity: Math.pow(1 - t, 1.6) * Math.min(1, p * 25) },
      dot: { d: circle(12, 12, 1.9 + 0.6 * swell) },
    };
  },
}));
