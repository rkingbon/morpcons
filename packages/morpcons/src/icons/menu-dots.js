/** @mc-source  More ↔ Close — the outer dots stretch into bars that cross into an X; the middle dot shrinks away. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

// A dot is a 2×2 rect with radius 1 (a circle); a bar is a zero-height rect (a line).
const bar = rect(3.5, 12, 17, 0, 0);

export default registerMorpCon(defineMorpCon({
  name: 'menu-dots',
  title: 'More',
  category: 'navigation',
  tier: 'paid',
  tags: ['more', 'ellipsis', 'dots', 'options', 'menu', 'overflow', 'close', 'actions'],
  states: ['more', 'close'],
  duration: 480,
  parts: {
    left: { d: rect(4, 11, 2, 2, 1), fill: 1, close: { d: bar, fill: 0, rotate: 45 } },
    mid: { d: rect(11, 11, 2, 2, 1), fill: 1, close: { scale: 0, opacity: 0 } },
    right: { d: rect(18, 11, 2, 2, 1), fill: 1, close: { d: bar, fill: 0, rotate: -45 } },
  },
  timing: {
    mid: { span: 0.45 },
    left: { ease: 'outBack' },
    right: { ease: 'outBack' },
  },
  transitions: {
    'close>more': { mid: { delay: 0.45, span: 0.55, ease: 'outBack' } },
  },
}));
