/** @mc-source  Bicycle: idle ↔ riding — the pedal crank turns, spokes blur into the spinning wheels and the bike settles forward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'bicycle',
  title: 'Bicycle',
  category: 'vehicles',
  tier: 'free',
  tags: ['bicycle', 'bike', 'cycle', 'ride', 'cycling'],
  states: ['idle', 'riding'],
  duration: 560,
  parts: {
    rear: { d: circle(5.5, 16, 3.5) },
    front: { d: circle(18.5, 16, 3.5) },
    frame: { d: poly([5.5, 16], [11.5, 16], [15.5, 9.5], [8.5, 9.5], [11.5, 16]) },
    fork: { d: poly([18.5, 16], [15.5, 9.5], [15, 7]) },
    bar: { d: line(13.5, 7, 16, 7) },
    seat: { d: line(7, 7.5, 10, 7.5) },
    post: { d: line(8.5, 9.5, 8.5, 7.5) },
    crank: { d: line(11.5, 16, 13, 18.5), origin: [11.5, 16], riding: { rotate: 360 } },
    spokeR: { d: line(5.5, 16, 5.5, 13.5), origin: [5.5, 16], opacity: 0, riding: { opacity: 1, rotate: 360 } },
    spokeF: { d: line(18.5, 16, 18.5, 13.5), origin: [18.5, 16], opacity: 0, riding: { opacity: 1, rotate: 360 } },
  },
  loops: {
    riding: (t) => ({ crank: { rotate: t * 0.5 }, spokeR: { rotate: t * 0.9 }, spokeF: { rotate: t * 0.9 } }),
  },
  transitions: {
    'idle>riding': { crank: { ease: 'in' }, spokeR: { ease: 'in' }, spokeF: { ease: 'in' } },
    'riding>idle': { crank: { ease: 'out' }, spokeR: { ease: 'out', span: 0.6 }, spokeF: { ease: 'out', span: 0.6 } },
  },
}));
