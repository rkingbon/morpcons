/** @mc-source  Laundry Basket: empty ↔ full — two folded stacks of clothes grow up out of the basket, one on top of the other. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'laundry-basket',
  title: 'Laundry Basket',
  category: 'household',
  tier: 'paid',
  tags: ['laundry', 'basket', 'hamper', 'clothes', 'chores'],
  states: ['empty', 'full'],
  duration: 560,
  parts: {
    rim: { d: line(3, 11, 21, 11) },
    basket: { d: 'M 4.5 11 L 6 21 L 18 21 L 19.5 11' },
    slats: { d: 'M 9.5 14 L 9.8 18 M 14.5 14 L 14.2 18' },
    low: { d: rect(6.5, 11, 11, 0.01, 1.4), opacity: 0, full: { d: rect(6.5, 7.5, 11, 3.5, 1.4), opacity: 1 } },
    top: { d: rect(8.5, 7.5, 7, 0.01, 1.4), opacity: 0, full: { d: rect(8.5, 3.5, 7, 4, 1.4), opacity: 1 } },
  },
  transitions: {
    'empty>full': {
      low: { span: 0.55, ease: 'outBack' },
      top: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'full>empty': { top: { span: 0.5 }, low: { delay: 0.3, span: 0.6 } },
  },
}));
