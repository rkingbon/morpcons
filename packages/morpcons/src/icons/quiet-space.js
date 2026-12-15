/** @mc-source  Quiet Space: busy ↔ quiet — the jagged noise lines beside the head smooth out flat and a small moon rises above them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, poly } from '../shapes.js';

// Head in profile facing left: crown, brow, nose, lips, chin, neck, back of head.
const head = [
  [15, 3], [11.4, 4.6], [10.2, 8.2], [8.6, 11, 0.3], [10.3, 11.8], [10.3, 14], [12.2, 15.2],
  [13.4, 15.2], [13.4, 20.8, 0], [20.4, 20.8, 0], [19.8, 15.6], [21.4, 10.4], [20, 5.4],
];
const zig = (y, a) => poly([2.5, y], [3.8, y - a], [5.2, y + a], [6.5, y]);
const moon = 'M 4.567 2.41 A 2.6 2.6 0 1 0 7.39 5.233 A 2.275 2.275 0 0 1 4.567 2.41 Z';

export default registerMorpCon(defineMorpCon({
  name: 'quiet-space',
  title: 'Quiet Space',
  category: 'inclusive',
  tier: 'paid',
  tags: ['quiet room', 'sensory', 'calm', 'autism', 'noise', 'low stimulation'],
  states: ['busy', 'quiet'],
  duration: 600,
  parts: {
    head: { d: blob(head) },
    n1: { d: zig(10.5, 1.8), quiet: { d: zig(13, 0) } },
    n2: { d: zig(16.5, 1.8), quiet: { d: zig(17, 0) } },
    moon: { d: moon, origin: [4.8, 5], opacity: 0, scale: 0.4, quiet: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'busy>quiet': { n1: { span: 0.6, ease: 'out' }, n2: { delay: 0.1, span: 0.6, ease: 'out' }, moon: { delay: 0.45, span: 0.55, ease: 'outBack' } },
    'quiet>busy': { moon: { span: 0.4 }, n1: { delay: 0.3, span: 0.7, shake: 0.6 }, n2: { delay: 0.35, span: 0.65 } },
  },
  loops: {
    busy: (t) => ({ n1: { x: 0.3 * Math.sin(t / 50) }, n2: { x: 0.3 * Math.sin(t / 50 + 2) } }),
  },
}));
