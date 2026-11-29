/** @mc-source  Hexagon: the outline draws itself corner to corner, then erases from where it began. */
import { defineLoader, registerLoader } from '../loader.js';
import { polygon, polar } from '../shapes.js';

const clamp = (t) => Math.max(0, Math.min(1, t));
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const HEX = polygon(...Array.from({ length: 6 }, (_, i) => polar(12, 12, 9, -90 + i * 60)));

export default registerLoader(defineLoader({
  name: 'hexagon',
  title: 'Hexagon draw',
  category: 'shapes',
  tier: 'paid',
  tags: ['hexagon', 'draw', 'outline', 'stroke', 'shape', 'geometric', 'loading'],
  duration: 2000,
  still: 0.36,
  parts: {
    track: { d: HEX, opacity: 0.16 },
    line: { d: HEX },
  },
  frame(p) {
    // draw 0 → 1 in the first half, then the start chases the end around
    const grow = ease(clamp(p / 0.48));
    const shrink = ease(clamp((p - 0.5) / 0.48));
    return { line: { draw: grow - shrink, offset: shrink } };
  },
}));
