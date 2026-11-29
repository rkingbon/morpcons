/** @mc-source  More ↔ Close (vertical) — the outer dots stretch into bars that cross into an X; the middle dot shrinks away. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

// A dot is a 2×2 rect with radius 1 (a circle); a bar is a zero-width rect (a line).
const bar = rect(12, 3.5, 0, 17, 0);

export default registerMorpCon(defineMorpCon({
  name: 'kebab',
  title: 'More (Vertical)',
  category: 'navigation',
  tier: 'paid',
  tags: ['kebab', 'more', 'dots', 'vertical ellipsis', 'options', 'menu', 'overflow', 'close'],
  states: ['more', 'close'],
  duration: 480,
  parts: {
    top: { d: rect(11, 4, 2, 2, 1), fill: 1, close: { d: bar, fill: 0, rotate: 45 } },
    mid: { d: rect(11, 11, 2, 2, 1), fill: 1, close: { scale: 0, opacity: 0 } },
    bottom: { d: rect(11, 18, 2, 2, 1), fill: 1, close: { d: bar, fill: 0, rotate: -45 } },
  },
  timing: {
    mid: { span: 0.45 },
    top: { ease: 'outBack' },
    bottom: { ease: 'outBack' },
  },
  transitions: {
    'close>more': { mid: { delay: 0.45, span: 0.55, ease: 'outBack' } },
  },
}));
