/** @mc-source  Bus Stop: waiting ↔ arriving — a distant bus grows as it approaches, pulls up beside the stop sign and halts with a rock. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const far = { origin: [21.5, 19.5], scale: 0.45, opacity: 0.45, arriving: { scale: 1, opacity: 1 } };
const BUS = ['bus', 'win', 'wheelA', 'wheelB'];

export default registerMorpCon(defineMorpCon({
  name: 'bus-stop',
  title: 'Bus Stop',
  category: 'vehicles',
  tier: 'paid',
  tags: ['bus', 'stop', 'station', 'shelter', 'transit'],
  states: ['waiting', 'arriving'],
  duration: 700,
  parts: {
    sign: { d: circle(5, 5, 2.5) },
    pole: { d: line(5, 7.5, 5, 21.5) },
    bus: { d: rect(9, 7.5, 12.5, 10.5, 2), ...far },
    win: { d: line(9, 11.5, 21.5, 11.5), ...far },
    wheelA: { d: circle(12, 18, 1.5), ...far },
    wheelB: { d: circle(18.5, 18, 1.5), ...far },
  },
  transitions: {
    'waiting>arriving': Object.fromEntries(BUS.map((k) => [k, { ease: 'out', wiggle: 2 }])),
    'arriving>waiting': Object.fromEntries(BUS.map((k) => [k, { ease: 'in' }])),
  },
}));
