/** @mc-source  Flow: idle ↔ flowing — three chevrons step forward, then light up left to right in a repeating wave. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const chev = (x) => poly([x, 7.5], [x + 4.5, 12], [x, 16.5]);
const xs = [3.5, 9.5, 15.5];
const keys = ['c0', 'c1', 'c2'];

// a soft pulse travelling left → right; quiet chevrons dim to 35 %
const pulse = (t, i) => {
  const p = (((t / 1100 - i * 0.22) % 1) + 1) % 1;
  return Math.exp(-(((p - 0.25) / 0.16) ** 2));
};

export default registerMorpCon(defineMorpCon({
  name: 'flow',
  title: 'Flow',
  category: 'pointers',
  tier: 'paid',
  tags: ['flow', 'process', 'sequence', 'next', 'steps', 'progress'],
  states: ['idle', 'flowing'],
  duration: 480,
  parts: Object.fromEntries(keys.map((k, i) => [k, { d: chev(xs[i]) }])),
  loops: {
    flowing: (t) => Object.fromEntries(keys.map((k, i) => {
      const b = pulse(t, i);
      return [k, { opacity: 0.35 + 0.65 * b, x: 1 * b }];
    })),
  },
  transitions: {
    'idle>flowing': Object.fromEntries(keys.map((k, i) => [k, { delay: i * 0.15, span: 0.7, pop: 0.12 }])),
  },
}));
