/** @mc-source  Cell Division: one ↔ two — the round cell and its nucleus split apart into two smaller cells. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'mitosis',
  title: 'Cell Division',
  category: 'lab',
  tier: 'paid',
  tags: ['cell', 'mitosis', 'division', 'biology', 'growth'],
  states: ['one', 'two'],
  duration: 560,
  parts: {
    cellL: { d: circle(12, 12, 8.5), two: { d: circle(6, 12, 4) } },
    cellR: { d: circle(12, 12, 8.5), two: { d: circle(18, 12, 4) } },
    nucL: { d: circle(12, 12, 0.3), fill: 1, two: { d: circle(6, 12, 0.3) } },
    nucR: { d: circle(12, 12, 0.3), fill: 1, two: { d: circle(18, 12, 0.3) } },
  },
  transitions: {
    'one>two': {
      nucL: { span: 0.6, ease: 'out' },
      nucR: { span: 0.6, ease: 'out' },
      cellL: { delay: 0.2, span: 0.8, ease: 'outBack' },
      cellR: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
    'two>one': {
      cellL: { span: 0.8, ease: 'inOut' },
      cellR: { span: 0.8, ease: 'inOut' },
      nucL: { delay: 0.3, span: 0.7 },
      nucR: { delay: 0.3, span: 0.7 },
    },
  },
}));
