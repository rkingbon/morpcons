/** @mc-source  Loan: idle ↔ approved — the coin is passed down into the open hand and a check appears above it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const hand = 'M 2.5 14 L 5.5 14 C 6.6 14 7.5 14.4 8.3 15 L 9.6 16 L 13 16 A 1.5 1.5 0 0 1 13 19 L 9.5 19';
const palm = 'M 2.5 21 L 13.5 21 C 14.6 21 15.4 20.7 16.1 20 L 20.6 15.6 A 1.6 1.6 0 0 0 18.3 13.4 L 15 16.6';

export default registerMorpCon(defineMorpCon({
  name: 'loan',
  title: 'Loan',
  category: 'money',
  tier: 'paid',
  tags: ['loan', 'borrow', 'credit', 'lending', 'financing'],
  states: ['idle', 'approved'],
  revert: { approved: 1800 },
  duration: 640,
  parts: {
    hand: { d: hand },
    palm: { d: palm },
    coin: { d: circle(6.5, 6, 3.5), approved: { d: circle(12.5, 10, 3.5) } },
    mark: { d: line(6.5, 4.5, 6.5, 7.5), approved: { d: line(12.5, 8.5, 12.5, 11.5) } },
    check: { d: poly([16.5, 5], [18.2, 6.7], [21.5, 3.4]), draw: 0, approved: { draw: 1 } },
  },
  transitions: {
    'idle>approved': {
      coin: { span: 0.65, ease: 'inOut' }, mark: { span: 0.65, ease: 'inOut' },
      hand: { delay: 0.55, span: 0.3, hop: 0.8 }, palm: { delay: 0.55, span: 0.3, hop: 0.8 },
      check: { delay: 0.6, span: 0.4, ease: 'out', pop: 0.2 },
    },
    'approved>idle': { check: { span: 0.35 }, coin: { delay: 0.2, span: 0.8, ease: 'inOut' }, mark: { delay: 0.2, span: 0.8, ease: 'inOut' } },
  },
}));
