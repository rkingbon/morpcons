/** @mc-source  Exercise Bike: idle ↔ pedaling — the crank turns the pedal around and the flywheel spoke spins. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const CRANK = [9.5, 15.5];
const HUB = [16.5, 15.5];

export default registerMorpCon(defineMorpCon({
  name: 'spin-bike',
  title: 'Exercise Bike',
  category: 'fitness',
  tier: 'paid',
  tags: ['bike', 'spin', 'cycling', 'indoor', 'cardio'],
  states: ['idle', 'pedaling'],
  duration: 620,
  parts: {
    base: { d: line(3, 21, 21, 21) },
    frame: { d: poly([5, 21], [8, 8]) },
    seat: { d: line(5.5, 7, 10.5, 7) },
    tube: { d: line(CRANK[0] - 1.1, CRANK[1], 12.5, 15.5) },
    post: { d: poly([16.5, 11.5], [15, 4], [18.5, 4]) },
    fly: { d: circle(HUB[0], HUB[1], 4) },
    spoke: { d: line(HUB[0], HUB[1], HUB[0] + 1.6, HUB[1] - 1.6), origin: HUB, pedaling: { rotate: 360 } },
    crank: { d: poly(CRANK, [CRANK[0] + 1.8, CRANK[1] + 2.4], [CRANK[0] + 3.6, CRANK[1] + 2.4]), origin: CRANK, pedaling: { rotate: 180 } },
  },
  loops: {
    pedaling: (t) => ({ crank: { rotate: t * 0.36 }, spoke: { rotate: t * 0.9 } }),
  },
  transitions: {
    'idle>pedaling': { crank: { ease: 'in' }, spoke: { ease: 'in' } },
    'pedaling>idle': { crank: { ease: 'out' }, spoke: { ease: 'out' } },
  },
}));
