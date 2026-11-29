/** @mc-source  Location idle → locating → located — the pin bobs with a pulsing ring, then its dot pops solid. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const pin = 'M 12 21.5 C 9.5 19.2 5 14.8 5 9.5 A 7 7 0 0 1 19 9.5 C 19 14.8 14.5 19.2 12 21.5 Z';
const C = [12, 9.5];

export default registerMorpCon(defineMorpCon({
  name: 'location',
  title: 'Location',
  category: 'navigation',
  tier: 'paid',
  tags: ['location', 'pin', 'map', 'gps', 'locate', 'marker', 'place', 'here'],
  states: ['idle', 'locating', 'located'],
  duration: 460,
  parts: {
    pin: { d: pin, origin: [12, 21.5] },
    dot: { d: circle(12, 9.5, 2.5), origin: C, locating: { d: circle(12, 9.5, 0.8), fill: 1 }, located: { d: circle(12, 9.5, 2.5), fill: 1 } },
    ring: { d: circle(12, 9.5, 3.5), origin: C, opacity: 0, scale: 0.6, locating: { opacity: 1, scale: 1 } },
  },
  loops: {
    locating: (t) => {
      const p = (t % 1100) / 1100; // pulse phase
      const bob = -1.2 * Math.abs(Math.sin(t / 350));
      return {
        pin: { y: bob },
        dot: { y: bob },
        ring: { y: bob, scale: 0.6 + 0.8 * p, opacity: Math.min(1, p * 5) * (1 - p) },
      };
    },
  },
  transitions: {
    'idle>locating': { dot: { span: 0.6 }, ring: { delay: 0.2, span: 0.8, ease: 'out' } },
    'locating>located': {
      ring: { span: 0.4 },
      dot: { delay: 0.2, span: 0.8, ease: 'outBack', pop: 0.2 },
      pin: { hop: 2, ease: 'out' },
    },
    'located>idle': { dot: { span: 0.6 } },
  },
}));
