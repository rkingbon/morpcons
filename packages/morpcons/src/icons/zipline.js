/** @mc-source  Zipline: idle ↔ zipping — the rider's pulley slides down the sloped cable, legs swinging back, with speed lines behind. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

// Cable from (3, 4) to (21, 12); the rider hangs from a pulley at x = 6.5.
const slope = 8 / 18;
const DX = 9.5;
const ride = { origin: [6.5, 5.6], zipping: { x: DX, y: DX * slope, rotate: 14 } };
const RIDER = ['pulley', 'strap', 'head', 'body', 'legs'];

export default registerMorpCon(defineMorpCon({
  name: 'zipline',
  title: 'Zipline',
  category: 'trips',
  tier: 'paid',
  tags: ['zipline', 'adventure', 'ride', 'cable'],
  states: ['idle', 'zipping'],
  duration: 700,
  parts: {
    poleL: { d: line(3, 4, 3, 21.5) },
    poleR: { d: line(21, 12, 21, 21.5) },
    cable: { d: line(3, 4, 21, 12) },
    pulley: { d: circle(6.5, 5.6, 0.9), fill: 1, ...ride },
    strap: { d: line(6.5, 6.5, 6.5, 7.6), ...ride },
    head: { d: circle(6.5, 8.9, 1.2), ...ride },
    body: { d: line(6.5, 10.2, 6.5, 13.5), ...ride },
    legs: { d: poly([5.3, 16], [6.5, 13.5], [7.7, 16]), ...ride },
    speed: {
      d: 'M 8 9.5 L 11 10.8 M 9 12.5 L 11.5 13.6',
      draw: 0, opacity: 0, zipping: { draw: 1, opacity: 1 },
    },
  },
  loops: {
    zipping: (t) => {
      const r = 4 * Math.sin(t / 240);
      const out = Object.fromEntries(RIDER.map((k) => [k, { rotate: r }]));
      out.speed = { opacity: 0.6 + 0.4 * Math.sin(t / 110) };
      return out;
    },
  },
  transitions: {
    'idle>zipping': {
      ...Object.fromEntries(RIDER.map((k) => [k, { span: 0.8, ease: 'inOut' }])),
      speed: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'zipping>idle': { speed: { span: 0.3 }, ...Object.fromEntries(RIDER.map((k) => [k, { delay: 0.1, span: 0.9, ease: 'inOut' }])) },
  },
}));
