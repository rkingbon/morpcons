/** @mc-source  Houseplant: dry → watered — a drop falls into the soil and the drooping leaves perk back up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const leafL = 'M 12 11 C 8.8 11 6.3 9.3 5.5 6.5 C 8.8 6 11.3 7.8 12 11 Z';
const leafR = 'M 12 8.5 C 15.2 8.5 17.7 6.8 18.5 4 C 15.2 3.5 12.7 5.3 12 8.5 Z';
const drop = 'M 12 2 C 12.5 3 13.3 3.7 13.3 4.6 A 1.3 1.3 0 0 1 10.7 4.6 C 10.7 3.7 11.5 3 12 2 Z';

export default registerMorpCon(defineMorpCon({
  name: 'potted-plant',
  title: 'Houseplant',
  category: 'household',
  tier: 'paid',
  tags: ['houseplant', 'plant', 'pot', 'indoor', 'water'],
  states: ['dry', 'watered'],
  duration: 760,
  parts: {
    pot: { d: polygon([6, 14], [18, 14], [16.5, 21], [7.5, 21]) },
    stem: { d: line(12, 14, 12, 8.5) },
    leafL: { d: leafL, origin: [12, 11], rotate: -28, watered: { rotate: 0 } },
    leafR: { d: leafR, origin: [12, 8.5], rotate: 38, watered: { rotate: 0 } },
    drop: { d: drop, fill: 1, opacity: 0, watered: { y: 10 } },
  },
  transitions: {
    'dry>watered': {
      drop: { span: 0.4, ease: 'in', flash: 1 },
      leafL: { delay: 0.35, span: 0.65, ease: 'outBack' }, leafR: { delay: 0.45, span: 0.55, ease: 'outBack' },
      pot: { delay: 0.35, span: 0.3, pop: 0.05 },
    },
    'watered>dry': { drop: { span: 0.01 }, leafL: { span: 0.8, ease: 'inOut' }, leafR: { delay: 0.1, span: 0.8, ease: 'inOut' } },
  },
}));
