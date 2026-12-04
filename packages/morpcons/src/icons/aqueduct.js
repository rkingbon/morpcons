/** @mc-source  Aqueduct: dry ↔ flowing — water runs along the channel on top of the arches and drips off the end. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

// Deck with two round arches between three piers.
const body =
  'M 2 21 L 2 9.5 L 19 9.5 L 19 21 L 16.5 21 L 16.5 16.25 A 2.25 2.25 0 0 0 12 16.25 L 12 21 L 9 21 L 9 16.25 A 2.25 2.25 0 0 0 4.5 16.25 L 4.5 21 Z';
// Gently rippled water line running along the channel and pouring over the end.
const water = 'M 2 6 Q 4.5 5 7 6 T 12 6 T 17 6 Q 20.5 6 21 9.5';

export default registerMorpCon(defineMorpCon({
  name: 'aqueduct',
  title: 'Aqueduct',
  category: 'architecture',
  tier: 'paid',
  tags: ['aqueduct', 'arches', 'water', 'channel', 'roman'],
  states: ['dry', 'flowing'],
  duration: 620,
  parts: {
    body: { d: body },
    water: { d: water, draw: 0, opacity: 0, flowing: { draw: 1, opacity: 1 } },
    drip: { d: circle(21, 9.5, 0), fill: 1, opacity: 0, flowing: { d: circle(21, 13, 0.9), opacity: 1 } },
  },
  loops: {
    flowing: (t) => {
      const p = (t / 900) % 1;
      return { drip: { y: p * 4, opacity: 1 - p } };
    },
  },
  transitions: {
    'dry>flowing': {
      water: { span: 0.75, ease: 'out' },
      drip: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'flowing>dry': {
      drip: { span: 0.3 },
      water: { delay: 0.15, span: 0.7, ease: 'in' },
    },
  },
}));
