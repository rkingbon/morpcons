/** @mc-source  Grapes: full ↔ picked — the bottom grape pops off the bunch and bounces away to the side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const R = 2.3;
const bunch = [[7, 9], [12, 9], [17, 9], [9.5, 13.5], [14.5, 13.5]];

export default registerMorpCon(defineMorpCon({
  name: 'grapes',
  title: 'Grapes',
  category: 'food',
  tier: 'paid',
  tags: ['grapes', 'fruit', 'vine', 'wine', 'bunch'],
  states: ['full', 'picked'],
  duration: 600,
  parts: {
    stem: { d: blob([[12, 6.7], [12.4, 4.4], [14, 2.6]], { closed: false }) },
    leaf: { d: blob([[12.3, 4.4, 0], [9.5, 2.4], [6.8, 3.2, 0], [9.6, 4.8]]) },
    ...Object.fromEntries(bunch.map(([x, y], i) => [`g${i}`, { d: circle(x, y, R) }])),
    last: { d: circle(12, 18, R), origin: [12, 18], picked: { x: 5.5, y: 1.5 } },
  },
  transitions: {
    'full>picked': {
      last: { span: 1, ease: 'out', hop: 4 },
    },
    'picked>full': {
      last: { span: 1, ease: 'inOut', hop: 3 },
    },
  },
}));
