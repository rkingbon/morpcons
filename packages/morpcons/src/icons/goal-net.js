/** @mc-source  Goal: empty ↔ scored — a ball flies in from the left and the net mesh bulges back around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, poly } from '../shapes.js';

const open = { closed: false };
const IN = [12, 14.5];
const OUT = [2, 20];
const R = 2.6;

export default registerMorpCon(defineMorpCon({
  name: 'goal-net',
  title: 'Goal',
  category: 'fitness',
  tier: 'paid',
  tags: ['goal', 'net', 'score', 'soccer', 'hockey'],
  states: ['empty', 'scored'],
  duration: 600,
  parts: {
    hole: { role: 'mask', d: circle(...OUT, R * 0.5), fill: 1, maskWidth: 2, scored: { d: circle(...IN, R) } },
    frame: { d: poly([3, 20], [3, 5], [21, 5], [21, 20]) },
    v1: { d: blob([[9, 5], [9, 12.5], [9, 20]], open), mask: 'hole', scored: { d: blob([[9, 5], [8.2, 12.5], [9, 20]], open) } },
    v2: { d: blob([[15, 5], [15, 12.5], [15, 20]], open), mask: 'hole', scored: { d: blob([[15, 5], [15.8, 12.5], [15, 20]], open) } },
    h1: { d: blob([[3, 10], [12, 10], [21, 10]], open), mask: 'hole', scored: { d: blob([[3, 10], [12, 9.2], [21, 10]], open) } },
    h2: { d: blob([[3, 15], [12, 15], [21, 15]], open), mask: 'hole', scored: { d: blob([[3, 15], [12, 15.8], [21, 15]], open) } },
    ball: { d: circle(...OUT, R * 0.5), opacity: 0, scored: { d: circle(...IN, R), opacity: 1 } },
  },
  transitions: {
    'empty>scored': {
      ball: { span: 0.55, ease: 'out' },
      hole: { span: 0.55, ease: 'out' },
      v1: { delay: 0.45, span: 0.55, ease: 'spring' },
      v2: { delay: 0.45, span: 0.55, ease: 'spring' },
      h1: { delay: 0.45, span: 0.55, ease: 'spring' },
      h2: { delay: 0.45, span: 0.55, ease: 'spring' },
    },
    'scored>empty': {
      ball: { span: 0.5, ease: 'in' },
      hole: { span: 0.5, ease: 'in' },
    },
  },
}));
