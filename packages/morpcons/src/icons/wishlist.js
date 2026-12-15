/** @mc-source  Wishlist: idle ↔ added — the heart hops and drops back filled onto the list while the top line ticks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const heart =
  'M 17 20 C 13 17 12 15.5 12 13.6 C 12 12 13.2 11 14.5 11 C 15.6 11 16.4 11.6 17 12.5 ' +
  'C 17.6 11.6 18.4 11 19.5 11 C 20.8 11 22 12 22 13.6 C 22 15.5 21 17 17 20 Z';

export default registerMorpCon(defineMorpCon({
  name: 'wishlist',
  title: 'Wishlist',
  category: 'retail',
  tier: 'free',
  tags: ['wishlist', 'favorites', 'save for later', 'want', 'list'],
  states: ['idle', 'added'],
  duration: 640,
  parts: {
    l1: { d: line(3, 5, 21, 5), added: { d: line(9.5, 5, 21, 5) } },
    tick: { d: poly([3, 5], [4.6, 6.6], [7.2, 3.6]), draw: 0, added: { draw: 1 } },
    l2: { d: line(3, 10.5, 10, 10.5) },
    l3: { d: line(3, 16, 9, 16) },
    heart: { d: heart, origin: [17, 15.5], added: { fill: 1 } },
  },
  timing: {
    heart: { span: 0.7, ease: 'inOut', hop: 4 },
    l1: { delay: 0.45, span: 0.4, ease: 'out' },
    tick: { delay: 0.5, span: 0.5, ease: 'out' },
  },
  transitions: {
    'added>idle': { heart: { span: 0.5, hop: 0 }, l1: { delay: 0, span: 0.4 }, tick: { delay: 0, span: 0.35 } },
  },
}));
