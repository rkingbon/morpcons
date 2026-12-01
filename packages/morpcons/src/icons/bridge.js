/** @mc-source  Bridge: closed ↔ raised — the two bascule leaves lift apart from the middle on their pivots. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'bridge',
  title: 'Bridge',
  category: 'architecture',
  tier: 'free',
  tags: ['bridge', 'drawbridge', 'river', 'crossing', 'structure'],
  states: ['closed', 'raised'],
  duration: 650,
  parts: {
    pierL: { d: 'M 3 21 L 3 12 L 6 12 L 6 21' },
    pierR: { d: 'M 18 21 L 18 12 L 21 12 L 21 21' },
    leafL: { d: line(6, 12, 12, 12), origin: [6, 12], raised: { rotate: -62 } },
    leafR: { d: line(12, 12, 18, 12), origin: [18, 12], raised: { rotate: 62 } },
    water: { d: 'M 8.5 18 Q 10.25 16.8 12 18 Q 13.75 19.2 15.5 18' },
  },
  timing: {
    leafL: { ease: 'inOut' },
    leafR: { ease: 'inOut' },
  },
  transitions: {
    'raised>closed': {
      leafL: { ease: 'out' },
      leafR: { ease: 'out' },
    },
  },
}));
