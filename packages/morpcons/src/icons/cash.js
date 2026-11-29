/** @mc-source  Cash: idle → paid — the note slides in and its coin mark turns into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'cash',
  title: 'Cash',
  category: 'commerce',
  tier: 'paid',
  tags: ['cash', 'money', 'banknote', 'bill', 'payment', 'pay', 'paid', 'currency'],
  states: ['idle', 'paid'],
  revert: { paid: 1700 },
  duration: 560,
  parts: {
    note: { d: rect(2, 6, 20, 12, 2) },
    coin: { d: circle(12, 12, 2.5), origin: [12, 12], paid: { scale: 0, opacity: 0 } },
    dotL: { d: line(6, 12, 6.01, 12) },
    dotR: { d: line(18, 12, 18.01, 12) },
    check: { d: poly([8.6, 12.1], [10.9, 14.4], [15.4, 9.8]), draw: 0, paid: { draw: 1 } },
  },
  transitions: {
    'idle>paid': {
      note: { shake: 1.4, span: 0.6 }, dotL: { shake: 1.4, span: 0.6 }, dotR: { shake: 1.4, span: 0.6 },
      coin: { span: 0.35, ease: 'in' },
      check: { delay: 0.35, span: 0.65, ease: 'out', pop: 0.15 },
    },
    'paid>idle': { check: { span: 0.4 }, coin: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
}));
