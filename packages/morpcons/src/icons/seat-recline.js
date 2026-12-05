/** @mc-source  Seat Recline: upright ↔ reclined — the cabin seat's backrest tilts back on its pivot as one shape with the cushion. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// Side view, facing right. The backrest points (first three) rotate about the pivot.
const P = [8.5, 17];
const rot = ([x, y, k], deg) => {
  const a = (deg * Math.PI) / 180;
  const dx = x - P[0], dy = y - P[1];
  return [P[0] + dx * Math.cos(a) - dy * Math.sin(a), P[1] + dx * Math.sin(a) + dy * Math.cos(a), k];
};
const back = [[5, 4.5, 0.6], [8.5, 3, 0.6], [9.5, 13, 0.4]];
const seat = [[17.5, 13.5, 0.4], [17.5, 17.5, 0.4], [5.5, 17.5, 0.4]];
const pose = (deg) => blob([...back.map((p) => rot(p, deg)), ...seat]);

export default registerMorpCon(defineMorpCon({
  name: 'seat-recline',
  title: 'Seat Recline',
  category: 'trips',
  tier: 'paid',
  tags: ['seat', 'recline', 'airplane', 'cabin', 'comfort'],
  states: ['upright', 'reclined'],
  duration: 620,
  parts: {
    seat: { d: pose(0), reclined: { d: pose(-24) } },
    post: { d: line(12, 17.5, 12, 21) },
    foot: { d: line(8, 21, 16, 21) },
  },
  transitions: {
    'upright>reclined': { seat: { ease: 'outBack' } },
    'reclined>upright': { seat: { ease: 'inOut' } },
  },
}));
