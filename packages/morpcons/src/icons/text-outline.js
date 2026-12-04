/** @mc-source  Outline Text: solid ↔ outline — the filled A empties out into a hollow outline and its counter draws in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'text-outline',
  title: 'Outline Text',
  category: 'type',
  tier: 'paid',
  tags: ['outline text', 'hollow', 'stroke', 'typography', 'letter', 'style'],
  states: ['solid', 'outline'],
  duration: 560,
  parts: {
    body: {
      d: polygon([3.5, 20], [9.6, 4], [14.4, 4], [20.5, 20], [14.9, 20], [13.9, 16.6], [10.1, 16.6], [9.1, 20]),
      fill: 1,
      outline: { fill: 0 },
    },
    counter: { d: polygon([12, 8.4], [10.4, 13.2], [13.6, 13.2]), draw: 0, outline: { draw: 1 } },
  },
  transitions: {
    'solid>outline': { body: { span: 0.7, pop: 0.05 }, counter: { delay: 0.4, span: 0.6 } },
    'outline>solid': { counter: { span: 0.5 }, body: { delay: 0.3, span: 0.7, pop: 0.05 } },
  },
}));
