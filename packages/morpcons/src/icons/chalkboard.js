/** @mc-source  Chalkboard: blank ↔ written — a formula stroke writes across the board on its stand, then an underline. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

// Loopy chalk handwriting: alternating peaks and dips along y.
const chalk = (x0, x1, y, n, amp) =>
  blob(Array.from({ length: n }, (_, i) => [x0 + ((x1 - x0) * i) / (n - 1), y + (i === 0 || i === n - 1 ? 0 : i % 2 ? -amp : amp)]), { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'chalkboard',
  title: 'Chalkboard',
  category: 'learning',
  tier: 'paid',
  tags: ['chalkboard', 'blackboard', 'whiteboard', 'class', 'teach'],
  states: ['blank', 'written'],
  duration: 620,
  parts: {
    board: { d: rect(2, 3, 20, 13.5, 2) },
    legL: { d: line(7, 16.5, 5, 21.5) },
    legR: { d: line(17, 16.5, 19, 21.5) },
    w1: { d: chalk(6, 18, 8, 7, 1.1), draw: 0, written: { draw: 1 } },
    w2: { d: line(6, 12, 12.5, 12), draw: 0, written: { draw: 1 } },
  },
  transitions: {
    'blank>written': {
      w1: { span: 0.65, ease: 'linear' },
      w2: { delay: 0.62, span: 0.38, ease: 'out' },
    },
    'written>blank': { w2: { span: 0.4 }, w1: { delay: 0.15, span: 0.6 } },
  },
}));
