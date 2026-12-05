/** @mc-source  Magnet: off ↔ attracting — two particles are pulled in and snap down onto the pole tips. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// Horseshoe opening upward, poles on top.
const shoe = 'M 4.5 7.5 L 4.5 12.5 A 7.5 7.5 0 0 0 19.5 12.5 L 19.5 7.5 L 15 7.5 L 15 12.5 A 3 3 0 0 1 9 12.5 L 9 7.5 Z';

export default registerMorpCon(defineMorpCon({
  name: 'magnet',
  title: 'Magnet',
  category: 'workshop',
  tier: 'free',
  tags: ['magnet', 'attract', 'magnetic', 'pull'],
  states: ['off', 'attracting'],
  duration: 560,
  parts: {
    shoe: { d: shoe },
    poleL: { d: line(4.5, 10.5, 9, 10.5) },
    poleR: { d: line(15, 10.5, 19.5, 10.5) },
    dotL: { d: circle(5, 1.5, 1.2), fill: 1, opacity: 0, attracting: { d: circle(6.75, 4, 1.2), opacity: 1 } },
    dotR: { d: circle(19, 1.5, 1.2), fill: 1, opacity: 0, attracting: { d: circle(17.25, 4, 1.2), opacity: 1 } },
  },
  loops: {
  },
  transitions: {
    'off>attracting': {
      dotL: { delay: 0.35, span: 0.65, ease: 'in' },
      dotR: { delay: 0.45, span: 0.55, ease: 'in' },
      shoe: { delay: 0.8, span: 0.2, shake: 0.4 },
    },
    'attracting>off': {
      dotL: { span: 0.5 },
      dotR: { span: 0.5 },
    },
  },
}));
