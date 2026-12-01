/** @mc-source  Oxygen Level: idle ↔ reading — the fingertip slides up into the clip, it presses shut and a pulse wave runs across its screen. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const clip = rect(4.5, 2.5, 15, 11.5, 3);
const finger = (top) => `M 9 22 L 9 ${top + 3} A 3 3 0 0 1 15 ${top + 3} L 15 22`;

export default registerMorpCon(defineMorpCon({
  name: 'oximeter',
  title: 'Oxygen Level',
  category: 'health',
  tier: 'paid',
  tags: ['oximeter', 'spo2', 'oxygen', 'pulse', 'saturation'],
  states: ['idle', 'reading'],
  duration: 600,
  parts: {
    // the finger disappears inside the clip
    inside: { role: 'mask', d: clip, fill: 1, maskWidth: 2 },
    finger: { d: finger(16.5), mask: 'inside', reading: { d: finger(9) } },
    clip: { d: clip, origin: [12, 14] },
    wave: {
      d: poly([7.5, 8.25], [10, 8.25], [11.2, 5.8], [12.8, 10.7], [14, 8.25], [16.5, 8.25]),
      draw: 0,
      reading: { draw: 1 },
    },
  },
  loops: {
    reading: (t) => ({ wave: { opacity: 0.6 + 0.4 * Math.cos((t / 900) * Math.PI * 2) } }),
  },
  transitions: {
    'idle>reading': {
      finger: { span: 0.5, ease: 'out' },
      clip: { delay: 0.35, span: 0.3, pop: 0.05 },
      wave: { delay: 0.55, span: 0.45, ease: 'linear' },
    },
    'reading>idle': { wave: { span: 0.3 }, finger: { delay: 0.2, span: 0.8, ease: 'inOut' } },
  },
}));
