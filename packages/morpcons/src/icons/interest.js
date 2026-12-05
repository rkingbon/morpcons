/** @mc-source  Interest: idle ↔ accruing — the percent sign lifts above the coin and small coins tick up beside it one by one. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const up = { y: -3.5 };

export default registerMorpCon(defineMorpCon({
  name: 'interest',
  title: 'Interest',
  category: 'money',
  tier: 'paid',
  tags: ['interest', 'apr', 'yield', 'rate', 'earn'],
  states: ['idle', 'accruing'],
  duration: 620,
  parts: {
    coin: { d: circle(8.5, 15.5, 5.5) },
    mark: { d: line(8.5, 13.5, 8.5, 17.5) },
    slash: { d: line(20.5, 7.5, 15.5, 13.5), accruing: up },
    dotA: { d: circle(16, 8.3, 1.1), fill: 1, accruing: up },
    dotB: { d: circle(20, 12.7, 1.1), fill: 1, accruing: up },
    s1: { d: line(16, 20.5, 21, 20.5), draw: 0, accruing: { draw: 1 } },
    s2: { d: line(16, 17, 21, 17), draw: 0, accruing: { draw: 1 } },
  },
  transitions: {
    'idle>accruing': {
      slash: { span: 0.5, ease: 'outBack' }, dotA: { span: 0.5, ease: 'outBack' }, dotB: { span: 0.5, ease: 'outBack' },
      s1: { delay: 0.35, span: 0.3, ease: 'out', hop: 1 }, s2: { delay: 0.6, span: 0.3, ease: 'out', hop: 1 },
    },
    'accruing>idle': { s2: { span: 0.3 }, s1: { delay: 0.2, span: 0.3 }, slash: { delay: 0.3, span: 0.7 }, dotA: { delay: 0.3, span: 0.7 }, dotB: { delay: 0.3, span: 0.7 } },
  },
}));
