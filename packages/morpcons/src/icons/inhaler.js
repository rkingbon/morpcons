/** @mc-source  Inhaler: idle ↔ puffing — the canister presses down into the boot and a puff sprays from the mouthpiece. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const can = (top) => `M 14.5 8 L 14.5 ${top + 1} A 1 1 0 0 1 15.5 ${top} L 17.5 ${top} A 1 1 0 0 1 18.5 ${top + 1} L 18.5 8`;
const spray = {
  s0: line(6.5, 17.75, 3, 17.75),
  s1: line(6.5, 15.6, 3.6, 13.6),
  s2: line(6.5, 19.9, 3.6, 21.9),
};
const keys = Object.keys(spray);

export default registerMorpCon(defineMorpCon({
  name: 'inhaler',
  title: 'Inhaler',
  category: 'health',
  tier: 'paid',
  tags: ['inhaler', 'asthma', 'breathe', 'respiratory', 'puffer'],
  states: ['idle', 'puffing'],
  duration: 560,
  parts: {
    boot: { d: polygon([13, 8], [20, 8], [20, 20.5], [8.5, 20.5], [8.5, 15], [13, 15]) },
    can: { d: can(2.5), puffing: { d: can(5) } },
    ...Object.fromEntries(keys.map((k) => [k, { d: spray[k], draw: 0, opacity: 0, puffing: { draw: 1, opacity: 1 } }])),
  },
  loops: {
    puffing: (t) => Object.fromEntries(keys.map((k, i) => [k, { opacity: 0.55 + 0.45 * Math.cos(((t / 1000) - i * 0.15) * Math.PI * 2) }])),
  },
  transitions: {
    'idle>puffing': {
      can: { span: 0.35, ease: 'in' },
      ...Object.fromEntries(keys.map((k, i) => [k, { delay: 0.32 + i * 0.06, span: 0.5, ease: 'out' }])),
    },
    'puffing>idle': {
      ...Object.fromEntries(keys.map((k) => [k, { span: 0.4 }])),
      can: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
