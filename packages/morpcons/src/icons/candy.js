/** @mc-source  Candy: wrapped ↔ unwrapped — the twisted wrapper ends open out flat, and a swirl shows on the sweet. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts, polygon } from '../shapes.js';

const body = (rx, ry) => blob(ellipsePts(12, 12, rx, ry, 8));
const swirl = (a) => blob([[12 - 2 * a, 12 + 0.5 * a], [12, 12 - 2 * a], [12 + 2.4 * a, 12 + 0.5 * a], [12, 12 + 3 * a]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'candy',
  title: 'Candy',
  category: 'food',
  tier: 'paid',
  tags: ['candy', 'sweet', 'treat', 'sugar', 'halloween'],
  states: ['wrapped', 'unwrapped'],
  duration: 560,
  parts: {
    body: { d: body(5.5, 4.5), unwrapped: { d: body(5, 5) } },
    stripe: { d: blob([[10, 9.5], [11.2, 12], [12.5, 14.5]], { closed: false }), unwrapped: { d: blob([[9.3, 12.5], [10.5, 9.5], [13.2, 9.8]], { closed: false }) } },
    endL: { d: polygon([7, 12], [2.5, 7.5], [2.5, 16.5]), origin: [7, 12], unwrapped: { rotate: -32, x: -0.5 } },
    endR: { d: polygon([17, 12], [21.5, 7.5], [21.5, 16.5]), origin: [17, 12], unwrapped: { rotate: 32, x: 0.5 } },
  },
  transitions: {
    'wrapped>unwrapped': {
      endL: { span: 0.7, ease: 'outBack' },
      endR: { delay: 0.1, span: 0.7, ease: 'outBack' },
      body: { delay: 0.2, span: 0.7, ease: 'out', pop: 0.06 },
      stripe: { delay: 0.3, span: 0.7 },
    },
    'unwrapped>wrapped': {
      body: { span: 0.5 },
      endL: { delay: 0.2, span: 0.7, ease: 'out' },
      endR: { delay: 0.3, span: 0.7, ease: 'out' },
      stripe: { delay: 0.3, span: 0.7 },
    },
  },
}));
