/** @mc-source  Pet Bowl: empty ↔ full — kibble drops in and piles into a mound above the rim. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const bowl = blob([[3.5, 12.4, 0], [5.2, 17.6], [9, 20.4], [15, 20.4], [18.8, 17.6], [20.5, 12.4, 0], [12, 12.4, 0]]);
const kib = (x, y) => circle(x, y, 0.8);

export default registerMorpCon(defineMorpCon({
  name: 'pet-bowl',
  title: 'Pet Bowl',
  category: 'creatures',
  tier: 'free',
  tags: ['pet', 'bowl', 'food', 'feed', 'dog', 'cat'],
  states: ['empty', 'full'],
  duration: 560,
  parts: {
    bowl: { d: bowl },
    mound: { d: blob([[5.6, 12.4], [7, 8.4], [12, 6.4], [17, 8.4], [18.4, 12.4]], { closed: false }), draw: 0, full: { draw: 1 } },
    k1: { d: kib(9, 9.8), fill: 1, y: -6, opacity: 0, full: { y: 0, opacity: 1 } },
    k2: { d: kib(12, 9.2), fill: 1, y: -6, opacity: 0, full: { y: 0, opacity: 1 } },
    k3: { d: kib(15, 9.8), fill: 1, y: -6, opacity: 0, full: { y: 0, opacity: 1 } },
  },
  transitions: {
    'empty>full': {
      k1: { span: 0.55, ease: 'in' },
      k2: { delay: 0.12, span: 0.55, ease: 'in' },
      k3: { delay: 0.24, span: 0.55, ease: 'in' },
      mound: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'full>empty': {
      k3: { span: 0.3 },
      k2: { delay: 0.05, span: 0.3 },
      k1: { delay: 0.1, span: 0.3 },
      mound: { delay: 0.2, span: 0.4 },
    },
  },
}));
