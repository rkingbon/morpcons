/** @mc-source  Ticket: idle ↔ used — a check stamps the ticket. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const outline =
  'M 2.5 9 A 3 3 0 0 1 2.5 15 L 2.5 17 A 2 2 0 0 0 4.5 19 L 19.5 19 A 2 2 0 0 0 21.5 17 L 21.5 15 ' +
  'A 3 3 0 0 1 21.5 9 L 21.5 7 A 2 2 0 0 0 19.5 5 L 4.5 5 A 2 2 0 0 0 2.5 7 Z';

export default registerMorpCon(defineMorpCon({
  name: 'ticket',
  title: 'Ticket',
  category: 'commerce',
  tier: 'paid',
  tags: ['ticket', 'admission', 'event', 'pass', 'coupon', 'voucher', 'used', 'redeemed'],
  states: ['idle', 'used'],
  duration: 520,
  parts: {
    outline: { d: outline, origin: [12, 12] },
    perf1: { d: line(15, 8, 15, 8.5) },
    perf2: { d: line(15, 11.75, 15, 12.25) },
    perf3: { d: line(15, 15.5, 15, 16) },
    check: { d: poly([6.3, 12.2], [8.4, 14.3], [11.8, 10]), draw: 0, used: { draw: 1 } },
  },
  transitions: {
    'idle>used': {
      outline: { pop: 0.05 },
      check: { span: 0.7, ease: 'out', pop: 0.15 },
      perf1: { delay: 0.3, span: 0.3, pop: 0.6 }, perf2: { delay: 0.38, span: 0.3, pop: 0.6 }, perf3: { delay: 0.46, span: 0.3, pop: 0.6 },
    },
    'used>idle': { check: { span: 0.5 } },
  },
}));
