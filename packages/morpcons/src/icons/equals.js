/** @mc-source  Equals: idle ↔ solved — the two staggered bars slide in from the sides and lock into parallel alignment with a pulse. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'equals',
  title: 'Equals',
  category: 'math',
  tier: 'free',
  tags: ['equals', 'equal', 'result', 'sum', 'operator'],
  states: ['idle', 'solved'],
  duration: 560,
  parts: {
    top: { d: line(3, 8.5, 14, 8.5), solved: { d: line(5, 9.5, 19, 9.5) } },
    bottom: { d: line(10, 15.5, 21, 15.5), solved: { d: line(5, 14.5, 19, 14.5) } },
  },
  timing: {
    top: { span: 0.75, ease: 'outBack' },
    bottom: { delay: 0.1, span: 0.75, ease: 'outBack' },
  },
  transitions: {
    'idle>solved': {
      top: { delay: 0, span: 1, ease: 'outBack', pop: 0.12 },
      bottom: { delay: 0.05, span: 0.95, ease: 'outBack', pop: 0.12 },
    },
  },
}));
