/** @mc-source  Spider: hanging ↔ descending — the thread pays out and the spider drops down it with a springy bounce. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const CX = 12, CY = 7.8, DROP = 4.2;
// Legs (right side, relative to the body center; mirrored for the left): up, out, down.
const legPts = [
  [[2.2, 0.6], [6.4, -3], [6.4, -5]],
  [[2.6, 2.2], [8, 2.2], [9.4, 3.8]],
  [[2.2, 3.8], [6.4, 7.4], [6.4, 9.4]],
];
const legs = legPts
  .flatMap((pts) => [pts, pts.map(([x, y]) => [-x, y])])
  .map((pts) => poly(...pts.map(([x, y]) => [CX + x, CY + y])))
  .join(' ');
const DOWN = { y: DROP };

export default registerMorpCon(defineMorpCon({
  name: 'spider',
  title: 'Spider',
  category: 'creatures',
  tier: 'paid',
  tags: ['spider', 'web', 'insect', 'halloween', 'arachnid'],
  states: ['hanging', 'descending'],
  duration: 640,
  parts: {
    thread: { d: line(CX, 2, CX, CY - 2.9), descending: { d: line(CX, 2, CX, CY - 2.9 + DROP) } },
    head: { d: circle(CX, CY - 1.6, 1.3), descending: DOWN },
    body: { d: circle(CX, CY + 2.4, 2.8), descending: DOWN },
    legs: { d: legs, origin: [CX, CY + 2], descending: DOWN },
  },
  timing: {
    thread: { ease: 'spring' },
    head: { ease: 'spring' },
    body: { ease: 'spring' },
    legs: { ease: 'spring' },
  },
  loops: {
    descending: (t) => ({ legs: { rotate: Math.sin(t / 420) * 2 } }),
  },
}));
