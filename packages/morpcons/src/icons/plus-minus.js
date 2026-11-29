/** @mc-source  Plus ↔ Minus — the vertical stroke swings down onto the horizontal one. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'plus-minus',
  title: 'Plus / Minus',
  category: 'actions',
  tier: 'free',
  tags: ['plus', 'minus', 'expand', 'collapse', 'add', 'remove', 'accordion', 'toggle'],
  states: ['plus', 'minus'],
  duration: 420,
  parts: {
    vertical: { d: line(12, 5, 12, 19), minus: { rotate: 90 } },
    horizontal: { d: line(5, 12, 19, 12) },
  },
  timing: { vertical: { ease: 'outBack' } },
  transitions: {
    'plus>minus': { horizontal: { delay: 0.35, span: 0.65, pop: 0.06 } },
  },
}));
