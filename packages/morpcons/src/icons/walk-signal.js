/** @mc-source  Walk Signal: wait ↔ walk — the standing pedestrian in the signal box steps out: legs stride apart, arms swing and the body leans into a walk. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const MAN = ['head', 'torso', 'legs', 'arms'];

export default registerMorpCon(defineMorpCon({
  name: 'walk-signal',
  title: 'Walk Signal',
  category: 'vehicles',
  tier: 'paid',
  tags: ['walk', 'signal', 'crosswalk', 'pedestrian', 'crossing'],
  states: ['wait', 'walk'],
  duration: 560,
  parts: {
    box: { d: rect(4, 2.5, 16, 19, 3) },
    head: { d: circle(12, 6.2, 1.5), walk: { d: circle(12.8, 6.2, 1.5) } },
    torso: { d: line(12, 9.5, 12, 14), walk: { d: line(12.3, 9.5, 11.3, 14) } },
    legs: { d: poly([10.8, 18.5], [12, 14], [13.2, 18.5]), walk: { d: poly([8.8, 18.5], [11.3, 14], [14, 18.5]) } },
    arms: { d: poly([10, 13.5], [12, 9.8], [14, 13.5]), walk: { d: poly([9, 12.5], [12.1, 10.3], [14.8, 13]) } },
  },
  transitions: {
    'wait>walk': Object.fromEntries(MAN.map((k) => [k, { ease: 'outBack', hop: k === 'legs' ? 0 : 0.6 }])),
    'walk>wait': Object.fromEntries(MAN.map((k) => [k, { ease: 'inOut' }])),
  },
}));
