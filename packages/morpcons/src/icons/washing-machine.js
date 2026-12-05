/** @mc-source  Washing Machine: idle ↔ spinning — the water line in the round drum window kicks into a wave and starts turning round. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const D = [12, 14];

export default registerMorpCon(defineMorpCon({
  name: 'washing-machine',
  title: 'Washing Machine',
  category: 'household',
  tier: 'free',
  tags: ['washing', 'machine', 'laundry', 'washer', 'appliance'],
  states: ['idle', 'spinning'],
  duration: 560,
  parts: {
    body: { d: rect(3.5, 2.5, 17, 19, 2.5) },
    strip: { d: line(3.5, 7, 20.5, 7) },
    k1: { d: circle(7, 4.8, 0.5), fill: 1 },
    k2: { d: circle(9.8, 4.8, 0.5), fill: 1 },
    drum: { d: circle(12, 14, 5) },
    water: {
      d: 'M 9 15 C 10 15 11 15 12 15 C 13 15 14 15 15 15',
      origin: D,
      spinning: { d: 'M 9 14.6 C 10 13 11 13 12 14.6 C 13 16.2 14 16.2 15 14.6' },
    },
  },
  loops: {
    spinning: (t) => ({ water: { rotate: t * 0.4 }, body: { x: 0.15 * Math.sin(t / 30) }, strip: { x: 0.15 * Math.sin(t / 30) } }),
  },
  transitions: {
    'idle>spinning': { water: { ease: 'outBack' } },
    'spinning>idle': { water: { ease: 'out' } },
  },
}));
