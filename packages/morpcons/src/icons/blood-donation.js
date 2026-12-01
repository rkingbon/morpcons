/** @mc-source  Blood Donation: idle → donated — the drop fills up from the bottom with a wavy surface and a plus pops at its side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const drop = 'M 10 21 C 6.7 21 4 18.4 4 15 C 4 11.4 7.5 8.4 10 4.5 C 12.5 8.4 16 11.4 16 15 C 16 18.4 13.3 21 10 21 Z';

// Mask covering everything above the blood line (black = hidden). y = surface height.
const f = (n) => Math.round(n * 1000) / 1000;
const sky = (y, a) =>
  `M -4 -8 L 28 -8 L 28 ${f(y)} C 23.5 ${f(y - a)} 19 ${f(y - a)} 16 ${f(y)} C 13 ${f(y + a)} 9 ${f(y + a)} 6 ${f(y)} C 3 ${f(y - a)} -1 ${f(y - a)} -4 ${f(y)} Z`;

export default registerMorpCon(defineMorpCon({
  name: 'blood-donation',
  title: 'Blood Donation',
  category: 'health',
  tier: 'paid',
  tags: ['blood', 'donate', 'donor', 'drop', 'transfusion'],
  states: ['idle', 'donated'],
  duration: 640,
  parts: {
    sky: { role: 'mask', d: sky(23.5, 1.2), fill: 1, donated: { d: sky(2, 1.2) } },
    blood: { d: drop, fill: 1, mask: 'sky', origin: [10, 14] },
    outline: { d: drop, origin: [10, 14] },
    plusV: { d: line(18.5, 3, 18.5, 8), origin: [18.5, 5.5], scale: 0, donated: { scale: 1 } },
    plusH: { d: line(16, 5.5, 21, 5.5), origin: [18.5, 5.5], scale: 0, donated: { scale: 1 } },
  },
  transitions: {
    'idle>donated': {
      sky: { span: 0.75, ease: 'inOut' },
      outline: { delay: 0.6, span: 0.4, pop: 0.08 },
      blood: { delay: 0.6, span: 0.4, pop: 0.08 },
      plusV: { delay: 0.6, span: 0.4, ease: 'outBack' },
      plusH: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'donated>idle': { plusV: { span: 0.35 }, plusH: { span: 0.35 }, sky: { delay: 0.2, span: 0.8, ease: 'inOut' } },
  },
}));
