/** @mc-source  Handwriting: idle ↔ writing — a looping cursive line writes itself on from left to right above a baseline. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// Three cursive loops: a prolate trochoid, sampled every 45°.
const pts = [];
for (let i = 0; i <= 24; i++) {
  const t = (i * Math.PI) / 4;
  pts.push([3 + 0.955 * t + 2.5 * Math.sin(t), 12 + 4.8 * Math.cos(t)]);
}
const script = blob(pts, { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'handwriting',
  title: 'Handwriting',
  category: 'type',
  tier: 'paid',
  tags: ['handwriting', 'cursive', 'script', 'signature', 'writing', 'font'],
  states: ['idle', 'writing'],
  duration: 900,
  parts: {
    script: { d: script, draw: 0.36, writing: { draw: 1 } },
    base: { d: line(3, 20.5, 21, 20.5) },
  },
  transitions: {
    'idle>writing': { script: { ease: 'linear' } },
    'writing>idle': { duration: 420, script: { ease: 'inOut' } },
  },
}));
