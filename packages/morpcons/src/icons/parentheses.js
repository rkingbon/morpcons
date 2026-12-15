/** @mc-source  Parentheses: open ↔ grouped — two curved brackets slide inward to enclose the dot, which pops up to size. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'parentheses',
  title: 'Parentheses',
  category: 'math',
  tier: 'paid',
  tags: ['parentheses', 'brackets', 'group', 'expression', 'order'],
  states: ['open', 'grouped'],
  duration: 600,
  parts: {
    left: { d: 'M 6 3.5 C 2.5 8 2.5 16 6 20.5', grouped: { d: 'M 9.5 4 C 6 8.5 6 15.5 9.5 20' } },
    right: { d: 'M 18 3.5 C 21.5 8 21.5 16 18 20.5', grouped: { d: 'M 14.5 4 C 18 8.5 18 15.5 14.5 20' } },
    dot: { d: circle(12, 12, 1.4), fill: 1, origin: [12, 12], scale: 0.6, grouped: { scale: 1 } },
  },
  timing: {
    left: { span: 0.7, ease: 'outBack' },
    right: { span: 0.7, ease: 'outBack' },
    dot: { delay: 0.45, span: 0.55, ease: 'outBack', pop: 0.3 },
  },
}));
