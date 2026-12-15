/** @mc-source  Bumper Car: idle ↔ bump — the car hits the wall and bounces back with impact lines while its pole sparks on the ceiling grid. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, sparkle } from '../shapes.js';

const back = { origin: [11, 20], bump: { x: -1.5, rotate: -3 } };
const CAR = ['car', 'head', 'pole'];

export default registerMorpCon(defineMorpCon({
  name: 'bumper-car',
  title: 'Bumper Car',
  category: 'trips',
  tier: 'paid',
  tags: ['bumper', 'car', 'fair', 'amusement', 'ride', 'dodgem'],
  states: ['idle', 'bump'],
  duration: 560,
  parts: {
    ceiling: { d: line(8, 3, 15, 3) },
    wall: { d: line(21, 9, 21, 21.5) },
    car: { d: 'M 3.5 20 L 3.5 15.5 C 3.5 14 4.5 13 6 13 L 11 13 L 12.5 15 L 16.5 15 C 17.5 15 18.5 15.8 18.5 17 L 18.5 20 Z', ...back },
    head: { d: circle(7.5, 10.3, 1.5), ...back },
    pole: { d: line(11, 13, 11, 3), ...back },
    spark: { d: sparkle(11, 3, 2.2, 0.55), fill: 1, origin: [11, 3], scale: 0, opacity: 0, bump: { scale: 1, opacity: 1, x: -2.4 } },
    hit: { d: 'M 19.2 11 L 20 13 M 19 16 L 20.4 16 M 19.2 21 L 20 19', draw: 0, bump: { draw: 1 } },
  },
  loops: {
    bump: (t) => ({ spark: { opacity: 0.55 + 0.45 * Math.abs(Math.sin(t / 90)), scale: 0.85 + 0.15 * Math.sin(t / 70) } }),
  },
  transitions: {
    'idle>bump': {
      ...Object.fromEntries(CAR.map((k) => [k, { span: 0.55, ease: 'outBack', shake: 0.6 }])),
      wall: { span: 0.4, shake: 0.4 },
      hit: { span: 0.35, ease: 'out' },
      spark: { delay: 0.15, span: 0.5, ease: 'outBack' },
    },
    'bump>idle': { spark: { span: 0.3 }, hit: { span: 0.3 } },
  },
}));
