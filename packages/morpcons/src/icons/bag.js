/** @mc-source  Bag: idle → added — the plus swings into a check and the handle hops. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'bag',
  title: 'Add to Bag',
  category: 'commerce',
  tier: 'paid',
  tags: ['bag', 'shopping bag', 'add', 'purchase', 'buy', 'store', 'added', 'tote'],
  states: ['idle', 'added'],
  revert: { added: 1700 },
  duration: 500,
  parts: {
    body: { d: rect(4, 8, 16, 13, 2.5), origin: [12, 21] },
    handle: { d: 'M 8.5 8 L 8.5 6.5 A 3.5 3.5 0 0 1 15.5 6.5 L 15.5 8' },
    vertical: { d: line(12, 11.5, 12, 17.5), added: { d: line(8.8, 14.6, 11, 16.8) } },
    horizontal: { d: line(9, 14.5, 15, 14.5), added: { d: line(11, 16.8, 15.4, 12.2) } },
  },
  timing: { vertical: { ease: 'outBack' }, horizontal: { delay: 0.06, span: 0.94, ease: 'outBack' } },
  transitions: {
    'idle>added': { handle: { hop: 2, span: 0.7, delay: 0.2 }, body: { pop: 0.05, delay: 0.3, span: 0.6 } },
  },
}));
