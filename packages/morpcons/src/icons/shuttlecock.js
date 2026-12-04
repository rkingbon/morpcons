/** @mc-source  Badminton: idle ↔ hit — the shuttlecock tilts and darts down-left while speed lines trail behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

// drawn nose-down, then rotated 45° so the cork points down-left
const idle = { origin: [12, 12], rotate: 45, x: 1.5, y: -1.5 };
const hit = { origin: [12, 12], rotate: 58, x: -2.5, y: 2.5 };
const BIRD = ['cork', 'cone', 'f1', 'f2'];

export default registerMorpCon(defineMorpCon({
  name: 'shuttlecock',
  title: 'Badminton',
  category: 'fitness',
  tier: 'paid',
  tags: ['badminton', 'shuttlecock', 'birdie', 'racket', 'sport'],
  states: ['idle', 'hit'],
  duration: 600,
  parts: {
    cork: { d: circle(12, 18.3, 2.2), fill: 1, ...idle, hit },
    cone: { d: polygon([10.3, 15.5], [6, 5.5], [18, 5.5], [13.7, 15.5]), ...idle, hit },
    f1: { d: line(11.2, 14.8, 9.6, 6.8), ...idle, hit },
    f2: { d: line(12.8, 14.8, 14.4, 6.8), ...idle, hit },
    s1: { d: line(19, 5, 15.5, 8.5), draw: 0, hit: { draw: 1 } },
    s2: { d: line(21, 9, 18, 12), draw: 0, hit: { draw: 1 } },
  },
  transitions: {
    'idle>hit': {
      ...Object.fromEntries(BIRD.map((k) => [k, { span: 0.65, ease: 'outBack' }])),
      s1: { delay: 0.3, span: 0.5, ease: 'out' },
      s2: { delay: 0.4, span: 0.5, ease: 'out' },
    },
    'hit>idle': {
      s1: { span: 0.3 },
      s2: { span: 0.3 },
      ...Object.fromEntries(BIRD.map((k) => [k, { delay: 0.15, span: 0.85, ease: 'outBack' }])),
    },
  },
}));
