/** @mc-source  Count Overflow: normal ↔ overflow — the pill stretches wider, the 9 slides left and a plus draws in beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

// A 9 drawn as one open stroke: bowl round the top, tail down the right.
const nine = (cx) => {
  const cy = 10.4, r = 2.5;
  return blob([
    [cx + r, cy, 0], [cx + r * 0.7, cy - r * 0.75], [cx, cy - r], [cx - r * 0.75, cy - r * 0.7],
    [cx - r, cy], [cx - r * 0.7, cy + r * 0.75], [cx, cy + r], [cx + r * 0.75, cy + r * 0.7], [cx + r, cy, 0],
    [cx + r, cy + 3.4], [cx + r - 1.2, cy + 5.8, 0],
  ], { closed: false });
};

export default registerMorpCon(defineMorpCon({
  name: 'count-overflow',
  title: 'Count Overflow',
  category: 'type',
  tier: 'paid',
  tags: ['overflow', '99+', 'count', 'badge', 'max', 'limit'],
  states: ['normal', 'overflow'],
  duration: 520,
  parts: {
    pill: { d: rect(6, 4, 12, 16, 6), overflow: { d: rect(3, 4, 18, 16, 8) } },
    nine: { d: nine(12), x: 0, overflow: { x: -3.5 } },
    ph: { d: line(14, 12, 18, 12), draw: 0, origin: [16, 12], overflow: { draw: 1 } },
    pv: { d: line(16, 10, 16, 14), draw: 0, origin: [16, 12], overflow: { draw: 1 } },
  },
  timing: {
    pill: { span: 0.8 },
    nine: { delay: 0.1, span: 0.8 },
  },
  transitions: {
    'normal>overflow': {
      ph: { delay: 0.5, span: 0.5, ease: 'outBack' },
      pv: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'overflow>normal': {
      ph: { delay: 0, span: 0.4 },
      pv: { delay: 0, span: 0.4 },
      pill: { delay: 0.2, span: 0.8 },
      nine: { delay: 0.2, span: 0.8 },
    },
  },
}));
