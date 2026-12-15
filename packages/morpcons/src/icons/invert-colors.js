/** @mc-source  Invert Colors: normal ↔ inverted — a sweep line crosses the square, emptying the filled half and filling the empty one behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const K = 0.5523;
const f = (n) => Math.round(n * 1000) / 1000;
// Region from x0 to x1 inside the square (y 3–21). `side` = which edge carries the rounded corners.
function half(x0, x1, r, side) {
  const k = K * r;
  if (side === 'left') {
    return `M ${f(x1)} 3 L ${f(x0 + r)} 3 C ${f(x0 + r - k)} 3 ${f(x0)} ${f(3 + r - k)} ${f(x0)} ${f(3 + r)} ` +
      `L ${f(x0)} ${f(21 - r)} C ${f(x0)} ${f(21 - r + k)} ${f(x0 + r - k)} 21 ${f(x0 + r)} 21 L ${f(x1)} 21 Z`;
  }
  return `M ${f(x0)} 3 L ${f(x1 - r)} 3 C ${f(x1 - r + k)} 3 ${f(x1)} ${f(3 + r - k)} ${f(x1)} ${f(3 + r)} ` +
    `L ${f(x1)} ${f(21 - r)} C ${f(x1)} ${f(21 - r + k)} ${f(x1 - r + k)} 21 ${f(x1 - r)} 21 L ${f(x0)} 21 Z`;
}

export default registerMorpCon(defineMorpCon({
  name: 'invert-colors',
  title: 'Invert Colors',
  category: 'inclusive',
  tier: 'paid',
  tags: ['invert colors', 'negative', 'display', 'contrast', 'vision', 'filter'],
  states: ['normal', 'inverted'],
  duration: 600,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 3) },
    left: { d: half(3, 12, 3, 'left'), fill: 1, inverted: { d: half(12, 12, 0, 'left') } },
    right: { d: half(12, 12, 0, 'right'), fill: 1, inverted: { d: half(12, 21, 3, 'right') } },
  },
  transitions: {
    'normal>inverted': { left: { span: 0.5, ease: 'in' }, right: { delay: 0.5, span: 0.5, ease: 'out' }, frame: { delay: 0.5, span: 0.5, pop: 0.05 } },
    'inverted>normal': { right: { span: 0.5, ease: 'in' }, left: { delay: 0.5, span: 0.5, ease: 'out' }, frame: { delay: 0.5, span: 0.5, pop: 0.05 } },
  },
}));
