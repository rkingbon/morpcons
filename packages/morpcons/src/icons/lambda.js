/** @mc-source  Serverless Function: idle ↔ invoked — a ring pulses out from the tile as the lambda bounces. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const lam = 'M 8.5 17 L 11.8 11 M 9 7.5 L 10 7.5 C 10.7 7.5 11.1 7.8 11.4 8.4 L 15.5 17';

export default registerMorpCon(defineMorpCon({
  name: 'lambda',
  title: 'Serverless Function',
  category: 'developer',
  tier: 'paid',
  tags: ['lambda', 'serverless', 'function', 'cloud', 'invoke', 'faas'],
  states: ['idle', 'invoked'],
  revert: { invoked: 1600 },
  duration: 560,
  parts: {
    tile: { d: rect(4, 4, 16, 16, 3.5) },
    ring: { d: rect(4, 4, 16, 16, 3.5), opacity: 0, invoked: { d: rect(2, 2, 20, 20, 5) } },
    glyph: { d: lam, origin: [12, 17] },
  },
  transitions: {
    'idle>invoked': {
      glyph: { span: 0.6, hop: 1.4, ease: 'out' },
      tile: { delay: 0.35, span: 0.4, pop: 0.05 },
      ring: { delay: 0.3, span: 0.7, flash: 0.35, ease: 'out' },
    },
  },
}));
