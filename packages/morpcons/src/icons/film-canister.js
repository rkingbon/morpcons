/** @mc-source  Film Canister: idle ↔ winding — the film leader pulls out of the canister, its sprocket holes ticking along. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const HOLES = 'M 15.5 11.5 L 15.5 11.5 M 18.5 11.5 L 18.5 11.5';

export default registerMorpCon(defineMorpCon({
  name: 'film-canister',
  title: 'Film Canister',
  category: 'camera',
  tier: 'paid',
  tags: ['film', 'roll', 'analog', '35mm'],
  states: ['idle', 'winding'],
  duration: 700,
  parts: {
    body: { d: rect(3, 6.5, 10, 14, 2), origin: [8, 13.5] },
    knob: { d: rect(6, 3, 4, 3.5, 1), origin: [8, 4.75] },
    leader: {
      d: poly([13, 9.5], [15.5, 9.5], [15.5, 16], [13, 16]),
      winding: { d: poly([13, 9.5], [21, 9.5], [21, 16], [13, 16]) },
    },
    holes: { d: HOLES, x: -5, opacity: 0, winding: { x: 0, opacity: 1 } },
  },
  timing: { leader: { ease: 'out' }, holes: { ease: 'out' } },
  transitions: {
    'idle>winding': { knob: { span: 0.6, wiggle: 10 } },
  },
  loops: {
    winding: (t) => ({ knob: { rotate: Math.sin(t / 120) * 6 } }),
  },
}));
