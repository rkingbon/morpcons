/** @mc-source  Accessible Toilet: vacant ↔ occupied — the door sign's status light pops over, from an open vacant ring to a solid engaged dot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

const S = [17, 7];

export default registerMorpCon(defineMorpCon({
  name: 'accessible-toilet',
  title: 'Accessible Toilet',
  category: 'inclusive',
  tier: 'paid',
  tags: ['accessible toilet', 'restroom', 'wc', 'wheelchair', 'disabled toilet', 'facilities'],
  states: ['vacant', 'occupied'],
  duration: 520,
  parts: {
    plate: { d: rect(2.5, 2.5, 19, 19, 3) },
    head: { d: circle(7.6, 6.4, 1.4), fill: 1 },
    body: { d: poly([7.6, 9.2], [8, 13], [11.6, 13], [12.8, 17.4], [14, 17.4]) },
    wheel: { d: circle(8.4, 15.6, 3.2) },
    sign: { d: circle(S[0], S[1], 2.3), origin: S, occupied: { fill: 1 } },
  },
  transitions: {
    'vacant>occupied': { sign: { span: 0.6, ease: 'out', pop: 0.25 } },
    'occupied>vacant': { sign: { span: 0.6, ease: 'inOut' } },
  },
}));
