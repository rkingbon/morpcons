/** @mc-source  Hazard Lights: off ↔ on — the inner triangle fills and the nested triangles blink alternately. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

const O = [12, 14];

export default registerMorpCon(defineMorpCon({
  name: 'hazard-lights',
  title: 'Hazard Lights',
  category: 'vehicles',
  tier: 'paid',
  tags: ['hazard', 'lights', 'warning', 'emergency', 'flashers'],
  states: ['off', 'on'],
  duration: 420,
  parts: {
    outer: { d: polygon([12, 3.5], [21.5, 20], [2.5, 20]), origin: O },
    inner: { d: polygon([12, 10], [16, 16.5], [8, 16.5]), origin: O, on: { fill: 1 } },
  },
  loops: {
    on: (t) => {
      const p = Math.floor(t / 400) % 2;
      return { outer: { opacity: p ? 1 : 0.3 }, inner: { opacity: p ? 0.3 : 1 } };
    },
  },
  transitions: {
    'off>on': { outer: { pop: 0.08 }, inner: { pop: 0.2 } },
  },
}));
