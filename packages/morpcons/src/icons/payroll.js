/** @mc-source  Payroll: idle ↔ paid — a coin drops beside the person, landing on their shoulder line, and the badge pulses. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const person = { origin: [8.5, 20] };

export default registerMorpCon(defineMorpCon({
  name: 'payroll',
  title: 'Payroll',
  category: 'money',
  tier: 'paid',
  tags: ['payroll', 'salary', 'wages', 'payday', 'employees'],
  states: ['idle', 'paid'],
  revert: { paid: 1800 },
  duration: 620,
  parts: {
    head: { d: circle(8.5, 8, 3.5), ...person },
    body: { d: 'M 2.5 20.5 C 2.5 16.6 5.2 14 8.5 14 C 11.8 14 14.5 16.6 14.5 20.5', ...person },
    coin: { d: circle(18.5, 6, 3), origin: [18.5, 6], paid: { d: circle(18.5, 17.5, 3) } },
    mark: { d: line(18.5, 4.5, 18.5, 7.5), paid: { d: line(18.5, 16, 18.5, 19) } },
  },
  transitions: {
    'idle>paid': {
      coin: { span: 0.6, ease: 'in' }, mark: { span: 0.6, ease: 'in' },
      head: { delay: 0.55, span: 0.45, pop: 0.1 }, body: { delay: 0.55, span: 0.45, pop: 0.1 },
    },
    'paid>idle': { coin: { span: 0.7, ease: 'outBack' }, mark: { span: 0.7, ease: 'outBack' } },
  },
}));
