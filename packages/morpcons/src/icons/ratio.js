/** @mc-source  Ratio: even ↔ weighted — the two bars either side of the colon grow to unequal heights, one tall and one short. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'ratio',
  title: 'Ratio',
  category: 'math',
  tier: 'paid',
  tags: ['ratio', 'proportion', 'scale', 'compare', 'colon'],
  states: ['even', 'weighted'],
  duration: 680,
  parts: {
    left: { d: rect(3, 9, 5, 11, 1), fill: 1, weighted: { d: rect(3, 3, 5, 17, 1) } },
    right: { d: rect(16, 9, 5, 11, 1), fill: 1, weighted: { d: rect(16, 14, 5, 6, 1) } },
    c1: { d: circle(12, 11, 0.5), fill: 1 },
    c2: { d: circle(12, 17, 0.5), fill: 1 },
  },
  timing: {
    left: { span: 0.75, ease: 'outBack' },
    right: { delay: 0.15, span: 0.75, ease: 'outBack' },
  },
}));
