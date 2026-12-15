/** @mc-source  Empty State: empty ↔ filled — the open box rocks once on its base and a ball and a block drop in over the rim. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const rock = { origin: [12, 21] };
const drop = { opacity: 0, y: -7, filled: { opacity: 1, y: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'empty-state',
  title: 'Empty State',
  category: 'alerts',
  tier: 'paid',
  tags: ['empty', 'empty state', 'nothing here', 'no data', 'box', 'placeholder'],
  states: ['empty', 'filled'],
  duration: 680,
  parts: {
    box: { d: rect(4, 12, 16, 9, 1.5), ...rock },
    flapL: { d: line(4, 12, 2.5, 8), ...rock, filled: { d: line(4, 12, 2.5, 9.5) } },
    flapR: { d: line(20, 12, 21.5, 8), ...rock, filled: { d: line(20, 12, 21.5, 9.5) } },
    hint: { d: line(9.5, 16.5, 14.5, 16.5), filled: { opacity: 0, d: line(12, 16.5, 12, 16.5) } },
    ball: { d: circle(9, 9.3, 2.2), ...drop },
    block: { d: rect(12.6, 6.2, 4.8, 4.8, 0.8), origin: [15, 8.6], ...drop, filled: { opacity: 1, y: 0, rotate: 12 } },
  },
  timing: {
    hint: { span: 0.3 },
    ball: { delay: 0.25, span: 0.6, ease: 'outBack' },
    block: { delay: 0.4, span: 0.6, ease: 'outBack' },
  },
  transitions: {
    'empty>filled': { box: { wiggle: 6, span: 0.7 }, flapL: { wiggle: 6, span: 0.7 }, flapR: { wiggle: 6, span: 0.7 } },
    'filled>empty': { ball: { delay: 0, span: 0.45, ease: 'in' }, block: { delay: 0.08, span: 0.45, ease: 'in' }, hint: { delay: 0.4, span: 0.4 } },
  },
}));
