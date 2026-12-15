/** @mc-source  Speed Limit: normal ↔ exceeded — the sign's outer ring flashes and the "50" shakes in alarm. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const five = 'M 11 8.5 L 8.2 8.5 L 7.8 11.6 C 8.3 11.3 8.8 11.2 9.3 11.2 C 10.5 11.2 11.2 12.1 11.2 13.3 C 11.2 14.6 10.4 15.5 9.2 15.5 C 8.5 15.5 7.9 15.2 7.5 14.7';

export default registerMorpCon(defineMorpCon({
  name: 'speed-limit',
  title: 'Speed Limit',
  category: 'vehicles',
  tier: 'paid',
  tags: ['speed', 'limit', 'sign', 'road', 'warning'],
  states: ['normal', 'exceeded'],
  duration: 520,
  parts: {
    ring: { d: circle(12, 12, 9.5), origin: [12, 12], exceeded: { fill: 0.18 } },
    five: { d: five },
    zero: { d: rect(13, 8.5, 3.8, 7, 1.9) },
  },
  loops: {
    exceeded: (t) => ({
      ring: { opacity: 0.55 + 0.45 * Math.cos(t / 150) },
      five: { x: 0.35 * Math.sin(t / 35) },
      zero: { x: 0.35 * Math.sin(t / 35) },
    }),
  },
  transitions: {
    'normal>exceeded': { ring: { pop: 0.08 }, five: { shake: 1.2 }, zero: { shake: 1.2 } },
  },
}));
