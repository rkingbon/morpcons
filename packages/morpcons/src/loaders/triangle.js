/** @mc-source  Triangle: a dash races along each side of a slowly turning triangle, easing into the corners. */
import { defineLoader, registerLoader } from '../loader.js';
import { polygon, polar } from '../shapes.js';

const ease = (t) => 0.5 - 0.5 * Math.cos(Math.PI * t);
const CY = 12; // it turns, so it spins about the true centre
const R = 8.5;
const pts = [-90, 30, 150].map((a) => polar(12, CY, R, a));
const SIDES = 9; // sides travelled per cycle (three laps, one full turn)

export default registerLoader(defineLoader({
  name: 'triangle',
  title: 'Triangle chase',
  category: 'shapes',
  tier: 'paid',
  tags: ['triangle', 'chase', 'shape', 'path', 'geometric', 'loading'],
  duration: 3600,
  still: 0.08,
  parts: {
    track: { d: polygon(...pts), opacity: 0.18, origin: [12, CY] },
    dash: { d: polygon(...pts), origin: [12, CY] },
  },
  frame(p) {
    const t = p * SIDES;
    const side = Math.floor(t);
    const f = t - side;
    // each side: accelerate out of a corner, brake into the next
    const pos = (side + ease(f)) / 3;
    // stretch while fast, compact while turning a corner
    const draw = 0.12 + 0.15 * Math.sin(Math.PI * f);
    const rot = -p * 360;
    return {
      track: { rotate: rot },
      dash: { offset: pos - draw / 2, draw, rotate: rot },
    };
  },
}));
