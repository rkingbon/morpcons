/** @mc-source  Roller Coaster: idle ↔ riding — the car climbs to the crest, then dives down the drop and up the next rise along the track. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

// Track: one smooth wave, crest at x = 9, dip at x = 15.5.
const Y = (x) => 13 - 6 * Math.cos((2 * Math.PI * (x - 9)) / 13);
const slope = (x) => (Math.atan(6 * (2 * Math.PI / 13) * Math.sin((2 * Math.PI * (x - 9)) / 13)) * 180) / Math.PI;
const track = poly(...Array.from({ length: 20 }, (_, i) => { const x = 2.5 + i; return [x, Y(x)]; }));
// Car sits 2 units above the track (along the normal at the crest).
const car = rect(7.25, 3.5, 3.5, 2.5, 1);
const at = (x) => ({ x: x - 9, y: Y(x) - Y(9), rotate: slope(x) });

export default registerMorpCon(defineMorpCon({
  name: 'roller-coaster',
  title: 'Roller Coaster',
  category: 'trips',
  tier: 'paid',
  tags: ['roller', 'coaster', 'theme', 'park', 'ride', 'thrill'],
  states: ['idle', 'riding'],
  duration: 600,
  parts: {
    track: { d: track },
    post1: { d: line(9, 9, 9, 21) },
    post2: { d: line(20, 12, 20, 21) },
    car: { d: car, origin: [9, 7], ...at(5), riding: at(9) },
  },
  loops: {
    riding: (t) => {
      const p = (t / 1800) % 1;
      const x = 9 + p * 10.5;
      const a = at(x);
      return { car: { x: a.x, y: a.y, rotate: a.rotate, opacity: p > 0.85 ? 1 - (p - 0.85) / 0.15 : Math.min(1, p / 0.05 + 0.0001) } };
    },
  },
  transitions: {
    'idle>riding': { car: { ease: 'inOut' } },
    'riding>idle': { car: { ease: 'inOut' } },
  },
}));
