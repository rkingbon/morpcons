/** @mc-source  Eco House: idle ↔ efficient — the leaf inside the house fills in and a solar strip lights up on the roof. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const LEAF = 'M 8.8 18.6 C 8.3 14.6 10.8 12.2 15.4 12 C 15.2 16.2 12.9 18.8 8.8 18.6 Z';

export default registerMorpCon(defineMorpCon({
  name: 'eco-house',
  title: 'Eco House',
  category: 'ecology',
  tier: 'paid',
  tags: ['eco', 'house', 'green', 'efficient', 'home'],
  states: ['idle', 'efficient'],
  duration: 580,
  parts: {
    house: { d: 'M 3 10.5 L 12 3.5 L 21 10.5 L 21 21 L 3 21 Z' },
    vein: { role: 'mask', d: line(8.8, 18.6, 12.8, 14.6), draw: 0, efficient: { draw: 1 } },
    leaf: { d: LEAF, mask: 'vein', origin: [12, 15.5], efficient: { fill: 1 } },
    solar: { d: line(15.2, 3.1, 20.2, 7), opacity: 0, draw: 0, efficient: { opacity: 1, draw: 1 } },
  },
  timing: {
    leaf: { span: 0.6, ease: 'out', pop: 0.12 },
    vein: { delay: 0.3, span: 0.6, ease: 'out' },
    solar: { delay: 0.35, span: 0.65, ease: 'out' },
  },
}));
