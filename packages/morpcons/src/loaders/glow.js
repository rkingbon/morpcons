/** @mc-source  Glow: a solid core inside two soft halos that swell in turn. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle } from '../shapes.js';

const TAU = 2 * Math.PI;
const wave = (p) => 0.5 - 0.5 * Math.cos(TAU * p);

export default registerLoader(defineLoader({
  name: 'glow',
  title: 'Glow',
  category: 'pulse',
  tier: 'paid',
  tags: ['glow', 'halo', 'light', 'aura', 'soft', 'pulse', 'shine'],
  duration: 2600,
  still: 0.25,
  parts: {
    // Translucent filled discs stack into a soft radial falloff.
    outer: { d: circle(12, 12, 8), fill: 1, opacity: 0.1 },
    inner: { d: circle(12, 12, 5), fill: 1, opacity: 0.2 },
    core: { d: circle(12, 12, 2.4), fill: 1 },
  },
  frame(p) {
    const a = wave(p); // inner halo
    const b = wave(p - 0.5); // outer halo, half a cycle later
    return {
      inner: { d: circle(12, 12, 4.2 + 1.3 * a), opacity: 0.16 + 0.16 * a },
      outer: { d: circle(12, 12, 7 + 1.6 * b), opacity: 0.07 + 0.1 * b },
      core: { d: circle(12, 12, 2.3 + 0.25 * a) },
    };
  },
}));
