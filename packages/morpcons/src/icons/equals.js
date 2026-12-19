/** @mc-source  Equals: idle ↔ solved — the two faint, loosely spaced bars snap together into a crisp, bold equals sign with a small pop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'equals',
  title: 'Equals',
  category: 'math',
  tier: 'free',
  tags: ['equals', 'equal', 'result', 'sum', 'operator'],
  states: ['idle', 'solved'],
  duration: 520,
  parts: {
    top: { d: line(7, 7.5, 17, 7.5), opacity: 0.5, solved: { d: line(4.5, 9.5, 19.5, 9.5), opacity: 1 } },
    bottom: { d: line(7, 16.5, 17, 16.5), opacity: 0.5, solved: { d: line(4.5, 14.5, 19.5, 14.5), opacity: 1 } },
  },
  timing: {
    top: { span: 0.8, ease: 'outBack' },
    bottom: { span: 0.8, ease: 'outBack' },
  },
  transitions: {
    'idle>solved': {
      top: { span: 1, ease: 'outBack', pop: 0.15 },
      bottom: { span: 1, ease: 'outBack', pop: 0.15 },
    },
  },
}));
