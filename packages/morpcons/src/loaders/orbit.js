/** @mc-source  Orbit: a small planet circles a central dot along a faint track. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle } from '../shapes.js';

const TAU = Math.PI * 2;

export default registerLoader(defineLoader({
  name: 'orbit',
  title: 'Orbit',
  category: 'orbit',
  tier: 'free',
  tags: ['orbit', 'planet', 'satellite', 'circle', 'space', 'loading'],
  duration: 1400,
  still: 0.15,
  parts: {
    track: { d: circle(12, 12, 7.6), opacity: 0.2 },
    sun: { d: circle(12, 12, 1.8), fill: 1 },
    planet: { d: circle(12, 4.4, 1.4), fill: 1 },
  },
  frame(p) {
    // A touch faster at the top of the orbit, slower at the bottom.
    const rot = p * 360 + (40 / TAU) * Math.sin(TAU * p);
    return { planet: { rotate: rot } };
  },
}));
