/** @mc-source  Lounger: upright ↔ reclined — the backrest swings down on its hinge until the sunbed lies flat under the sun. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'lounger',
  title: 'Lounger',
  category: 'trips',
  tier: 'paid',
  tags: ['lounger', 'sunbed', 'deck', 'chair', 'beach'],
  states: ['upright', 'reclined'],
  duration: 600,
  parts: {
    sun: { d: circle(17.5, 6.5, 2.5) },
    // The backrest hinges at the head of the seat.
    back: { d: line(8.5, 15, 3.5, 6.5), origin: [8.5, 15], reclined: { rotate: -46 } },
    seat: { d: line(8.5, 15, 21, 15) },
    legA: { d: line(10.5, 15, 9.5, 20) },
    legB: { d: line(19, 15, 20, 20) },
  },
  transitions: {
    'upright>reclined': { back: { ease: 'outBack' }, sun: { delay: 0.4, span: 0.6, pop: 0.12 } },
    'reclined>upright': { back: { ease: 'inOut' } },
  },
}));
