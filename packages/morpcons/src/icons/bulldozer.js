/** @mc-source  Bulldozer: idle ↔ pushing — the blade drops to the ground and the dozer shoves forward while its tracks rumble. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const blade = (y) => `M 18 ${y} C 20.5 ${y + 1.5} 20.5 ${y + 6.5} 18 ${y + 8}`;
const fwd = { pushing: { x: 1 } };
const ROLL = ['tracks', 'wheelA', 'wheelB', 'cab'];

export default registerMorpCon(defineMorpCon({
  name: 'bulldozer',
  title: 'Bulldozer',
  category: 'vehicles',
  tier: 'paid',
  tags: ['bulldozer', 'dozer', 'construction', 'earthmover'],
  states: ['idle', 'pushing'],
  duration: 620,
  parts: {
    tracks: { d: rect(2.5, 15, 13, 5.5, 2.75), ...fwd },
    wheelA: { d: circle(5.25, 17.75, 0.9), ...fwd },
    wheelB: { d: circle(12.75, 17.75, 0.9), ...fwd },
    cab: { d: poly([4.5, 15], [4.5, 6.5], [10, 6.5], [11, 10.5], [15, 10.5], [15, 15]), ...fwd },
    arm: { d: line(15, 12.5, 18.5, 10.5), pushing: { d: line(15, 13.5, 18.5, 16.5), x: 1 } },
    blade: { d: blade(6.5), pushing: { d: blade(12.5), x: 1 } },
  },
  loops: {
    pushing: (t) => {
      const y = -0.25 * Math.abs(Math.sin(t / 100));
      return { cab: { y }, wheelA: { y: y * 0.4 }, wheelB: { y: y * 0.4 }, tracks: { y: y * 0.4 } };
    },
  },
  transitions: {
    'idle>pushing': {
      arm: { span: 0.5, ease: 'out' }, blade: { span: 0.5, ease: 'out' },
      ...Object.fromEntries(ROLL.map((k) => [k, { delay: 0.3, span: 0.7, ease: 'outBack' }])),
    },
    'pushing>idle': { arm: { delay: 0.3, span: 0.7, ease: 'outBack' }, blade: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
}));
