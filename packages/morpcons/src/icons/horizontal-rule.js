/** @mc-source  Divider: hidden ↔ shown — two text blocks part to make room and a rule draws across the gap between them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const up = { y: 0, shown: { y: -2.5 } };
const down = { y: 0, shown: { y: 2.5 } };

export default registerMorpCon(defineMorpCon({
  name: 'horizontal-rule',
  title: 'Divider',
  category: 'text',
  tier: 'paid',
  tags: ['divider', 'horizontal rule', 'separator', 'hr', 'line', 'break'],
  states: ['hidden', 'shown'],
  duration: 600,
  parts: {
    a1: { d: line(6, 6.5, 18, 6.5), ...up },
    a2: { d: line(6, 10, 14, 10), ...up },
    b1: { d: line(6, 14, 18, 14), ...down },
    b2: { d: line(6, 17.5, 14, 17.5), ...down },
    rule: { d: line(12, 12, 12, 12), opacity: 0, shown: { d: line(3, 12, 21, 12), opacity: 1 } },
  },
  transitions: {
    'hidden>shown': {
      a1: { span: 0.5, ease: 'outBack' }, a2: { span: 0.5, ease: 'outBack' },
      b1: { span: 0.5, ease: 'outBack' }, b2: { span: 0.5, ease: 'outBack' },
      rule: { delay: 0.3, span: 0.7, ease: 'out' },
    },
    'shown>hidden': {
      rule: { span: 0.5, ease: 'in' },
      a1: { delay: 0.35, span: 0.65 }, a2: { delay: 0.35, span: 0.65 },
      b1: { delay: 0.35, span: 0.65 }, b2: { delay: 0.35, span: 0.65 },
    },
  },
}));
