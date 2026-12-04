/** @mc-source  Chopsticks: open ↔ pinched — the tips close around a morsel and lift it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'chopsticks',
  title: 'Chopsticks',
  category: 'food',
  tier: 'paid',
  tags: ['chopsticks', 'asian', 'sushi', 'eat', 'noodles'],
  states: ['open', 'pinched'],
  duration: 560,
  parts: {
    a: { d: line(16.5, 2.5, 3, 12), pinched: { d: line(16.5, 2.5, 5, 13.5) } },
    b: { d: line(21.5, 7.5, 12.5, 20), pinched: { d: line(21.5, 7.5, 8.5, 16.5) } },
    morsel: { d: circle(7, 19.5, 1.2), fill: 1, pinched: { d: circle(6.75, 15, 1.2) } },
  },
  transitions: {
    'open>pinched': {
      a: { span: 0.75, ease: 'out' },
      b: { span: 0.75, ease: 'out' },
      morsel: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    'pinched>open': {
      morsel: { span: 0.55, ease: 'in' },
      a: { delay: 0.25, span: 0.75, ease: 'outBack' },
      b: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
  },
}));
