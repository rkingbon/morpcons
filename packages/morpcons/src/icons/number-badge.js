/** @mc-source  Number Badge: idle ↔ incremented — the 1 bends its stroke into a 2 and the circle pops. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

// Both digits are one open stroke of 6 points, so the 1 morphs into the 2.
const one = blob([[9.6, 9.6], [12.4, 7.2, 0], [12.4, 10.4], [12.4, 13.6], [12.4, 16.8, 0], [12.4, 16.8, 0]], { closed: false });
const two = blob([[9.3, 9.6], [12, 7.2], [14.7, 9.4], [13.6, 12.2], [9.3, 16.8, 0], [15, 16.8, 0]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'number-badge',
  title: 'Number Badge',
  category: 'type',
  tier: 'free',
  tags: ['number badge', 'count', 'step', 'numbered', 'circle number', 'counter'],
  states: ['idle', 'incremented'],
  duration: 480,
  parts: {
    ring: { d: circle(12, 12, 9) },
    digit: { d: one, incremented: { d: two } },
  },
  transitions: {
    'idle>incremented': { ring: { delay: 0.2, span: 0.8, pop: 0.1 }, digit: { span: 0.8, ease: 'outBack' } },
    'incremented>idle': { digit: { ease: 'inOut' } },
  },
}));
