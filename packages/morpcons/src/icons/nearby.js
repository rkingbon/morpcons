/** @mc-source  Nearby: idle ↔ scanning — a radar sweep spins out from the centre dot and lights up places as it passes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const blips = [[16.2, 7.8, 45], [7.8, 15.2, 232]]; // x, y, bearing from 12 o'clock
const SPEED = 0.24; // deg per ms

export default registerMorpCon(defineMorpCon({
  name: 'nearby',
  title: 'Nearby',
  category: 'maps',
  tier: 'free',
  tags: ['nearby', 'around', 'radar', 'discover', 'local'],
  states: ['idle', 'scanning'],
  duration: 520,
  parts: {
    ring: { d: circle(12, 12, 9) },
    center: { d: circle(12, 12, 1.8), fill: 1 },
    sweep: { d: line(12, 12, 12, 5), draw: 0, scanning: { draw: 1 } },
    ...Object.fromEntries(blips.map(([x, y], i) => [`b${i}`, { d: circle(x, y, 1.3), origin: [x, y], fill: 1, opacity: 0, scale: 0, scanning: { opacity: 1, scale: 1 } }])),
  },
  loops: {
    scanning: (t) => {
      const a = (t * SPEED) % 360;
      const glow = (bearing) => 0.25 + 0.75 * Math.max(0, 1 - (((a - bearing) % 360) + 360) % 360 / 240);
      return { sweep: { rotate: a }, b0: { opacity: glow(blips[0][2]) }, b1: { opacity: glow(blips[1][2]) } };
    },
  },
  transitions: {
    'idle>scanning': { sweep: { span: 0.5, ease: 'out' }, b0: { delay: 0.35, span: 0.5, ease: 'outBack' }, b1: { delay: 0.5, span: 0.5, ease: 'outBack' } },
    'scanning>idle': { b0: { span: 0.4 }, b1: { span: 0.4 }, sweep: { delay: 0.2, span: 0.5 } },
  },
}));
