/** @mc-source  Quantity: decrease ↔ increase — a stepper pill: the pressed button dips and the number between minus and plus rolls between 1 and 2. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const L = [5.8, 12];
const R = [18.2, 12];

export default registerMorpCon(defineMorpCon({
  name: 'quantity',
  title: 'Quantity',
  category: 'retail',
  tier: 'free',
  tags: ['quantity', 'stepper', 'amount', 'count', 'add more'],
  states: ['decrease', 'increase'],
  duration: 600,
  parts: {
    pill: { d: rect(2, 6.5, 20, 11, 5.5) },
    minus: { d: line(4.6, 12, 7.4, 12), origin: L },
    plus: { d: 'M 16.8 12 L 19.6 12 M 18.2 10.6 L 18.2 13.4', origin: R },
    one: { d: poly([11, 10], [12.5, 9], [12.5, 15]), increase: { y: -2.5, opacity: 0 } },
    two: { d: 'M 10.6 10.6 C 10.8 8.6 14 8.6 14 10.6 C 14 12 12 13 10.6 15 L 14.2 15', y: 2.5, opacity: 0, increase: { y: 0, opacity: 1 } },
  },
  transitions: {
    'decrease>increase': {
      plus: { span: 0.4, pop: -0.25 },
      one: { delay: 0.15, span: 0.5, ease: 'in' }, two: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'increase>decrease': {
      minus: { span: 0.4, pop: -0.25 },
      two: { delay: 0.15, span: 0.5, ease: 'in' }, one: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
