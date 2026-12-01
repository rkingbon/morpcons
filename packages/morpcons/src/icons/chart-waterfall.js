/** @mc-source  Waterfall Chart: start ↔ end — the floating bars step up one by one and the total bar rises last. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const xs = [7, 11, 15, 19];

// first column and total share a baseline; the two floating steps grow upward from the previous top
const parts = {
  c0: { d: line(xs[0], 17, xs[0], 12) },
  c1: { d: line(xs[1], 12, xs[1], 8.5), draw: 0, end: { draw: 1 } },
  c2: { d: line(xs[2], 8.5, xs[2], 5), draw: 0, end: { draw: 1 } },
  c3: { d: line(xs[3], 17, xs[3], 12), end: { d: line(xs[3], 17, xs[3], 5) } },
};

export default registerMorpCon(defineMorpCon({
  name: 'chart-waterfall',
  title: 'Waterfall Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['waterfall', 'bridge', 'cumulative', 'finance', 'variance'],
  states: ['start', 'end'],
  duration: 640,
  parts: {
    axis: { d: 'M 3 3 L 3 19 A 2 2 0 0 0 5 21 L 21 21' },
    ...parts,
  },
  transitions: {
    'start>end': {
      c1: { span: 0.4, ease: 'out' },
      c2: { delay: 0.25, span: 0.4, ease: 'out' },
      c3: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    'end>start': {
      c3: { span: 0.5 },
      c2: { delay: 0.2, span: 0.4 },
      c1: { delay: 0.45, span: 0.4 },
    },
  },
}));
