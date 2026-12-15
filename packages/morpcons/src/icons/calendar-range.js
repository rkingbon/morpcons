/** @mc-source  Date Range: single ↔ range — one highlighted day stretches into a bar across the week, its end dots sliding apart. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'calendar-range',
  title: 'Date Range',
  category: 'time',
  tier: 'free',
  tags: ['date range', 'period', 'from to', 'booking', 'span'],
  states: ['single', 'range'],
  duration: 560,
  parts: {
    page: { d: rect(3, 4.5, 18, 16.5, 2.5) },
    header: { d: line(3, 9.5, 21, 9.5) },
    ringL: { d: line(8, 2.5, 8, 6.5) },
    ringR: { d: line(16, 2.5, 16, 6.5) },
    pick: { d: rect(6.5, 12.5, 3.5, 3.5, 1), fill: 1, range: { d: rect(6.5, 12.5, 11.75, 3.5, 1.75) } },
    d1: { d: circle(12.4, 14.25, 0.2), range: { opacity: 0 } },
    d2: { d: circle(16.5, 14.25, 0.2), range: { opacity: 0 } },
    r1: { d: circle(8.25, 18.25, 0.2) },
    r2: { d: circle(12.4, 18.25, 0.2) },
    r3: { d: circle(16.5, 18.25, 0.2) },
  },
  timing: {
    pick: { span: 0.85, ease: 'outBack' },
    d1: { span: 0.3 },
    d2: { delay: 0.15, span: 0.3 },
  },
  transitions: {
    'range>single': { pick: { span: 0.7, ease: 'inOut' }, d1: { delay: 0.55, span: 0.4 }, d2: { delay: 0.4, span: 0.4 } },
  },
}));
