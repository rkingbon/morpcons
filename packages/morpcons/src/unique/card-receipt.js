/** @mc-source  Card → Receipt — the credit card stretches tall into a receipt, its stripe becomes a printed line and a check stamps it paid. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, poly } from '../shapes.js';

// Both outlines: TL, TR, BR, five points along the bottom (right → left), BL. 9 points.
const card = [
  [3, 5.5, 0.3], [21, 5.5, 0.3], [21, 18.5, 0.3],
  [18, 18.5, 0], [15, 18.5, 0], [12, 18.5, 0], [9, 18.5, 0], [6, 18.5, 0],
  [3, 18.5, 0.3],
];
const receipt = [
  [5.5, 3, 0.15], [18.5, 3, 0.15], [18.5, 20.6, 0],
  [16.3, 19, 0], [14.2, 20.6, 0], [12, 19, 0], [9.8, 20.6, 0], [7.7, 19, 0],
  [5.5, 20.6, 0],
];

export default registerMorpCon(defineMorpCon({
  name: 'card-receipt',
  title: 'Card to Receipt',
  category: 'commerce',
  tier: 'paid',
  tags: ['credit card', 'receipt', 'payment', 'paid', 'checkout', 'invoice', 'transaction', 'purchase'],
  states: ['card', 'paid'],
  duration: 680,
  parts: {
    body: { d: blob(card), paid: { d: blob(receipt) } },
    stripe: { d: line(3, 10, 21, 10), paid: { d: line(9, 7.4, 15, 7.4) } },
    number: { d: line(6.5, 14.6, 10, 14.6), paid: { d: line(9, 10.6, 13, 10.6) } },
    check: { d: poly([8.8, 14.4], [11, 16.4], [15.2, 12.4]), draw: 0, origin: [12, 14.4], paid: { draw: 1 } },
  },
  transitions: {
    'card>paid': {
      body: { span: 0.65, ease: 'inOut' },
      stripe: { delay: 0.05, span: 0.6 },
      number: { delay: 0.1, span: 0.6 },
      check: { delay: 0.6, span: 0.4, ease: 'out', pop: 0.2 },
    },
    'paid>card': {
      check: { span: 0.25 },
      body: { delay: 0.2, span: 0.7, ease: 'inOut' },
      stripe: { delay: 0.25, span: 0.7 },
      number: { delay: 0.3, span: 0.7 },
    },
  },
}));
