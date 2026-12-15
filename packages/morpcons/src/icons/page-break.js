/** @mc-source  Page Break: idle ↔ inserted — a dashed line cuts across the page and the lower half slides down, opening a gap between two pages. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const top = (b) => `M 5 ${b} V 5 A 2 2 0 0 1 7 3 H 17 A 2 2 0 0 1 19 5 V ${b}`;
const bot = (t) => `M 5 ${t} V 19 A 2 2 0 0 0 7 21 H 17 A 2 2 0 0 0 19 19 V ${t}`;
const DASH = 'M 2.5 12 H 4.5 M 8 12 H 10 M 14 12 H 16 M 19.5 12 H 21.5';

export default registerMorpCon(defineMorpCon({
  name: 'page-break',
  title: 'Page Break',
  category: 'text',
  tier: 'paid',
  tags: ['page break', 'break', 'new page', 'split', 'document', 'insert'],
  states: ['idle', 'inserted'],
  duration: 600,
  parts: {
    top: { d: top(12), inserted: { d: top(9) } },
    bot: { d: bot(12), inserted: { d: bot(15) } },
    t1: { d: line(8, 7, 16, 7), inserted: { d: line(8, 6, 16, 6), opacity: 0 } },
    b1: { d: line(8, 17, 16, 17), inserted: { d: line(8, 18, 16, 18), opacity: 0 } },
    dash: { d: DASH, draw: 0, opacity: 0, inserted: { draw: 1, opacity: 1 } },
  },
  transitions: {
    'idle>inserted': {
      dash: { span: 0.5, ease: 'out' },
      top: { delay: 0.3, span: 0.7, ease: 'outBack' },
      t1: { delay: 0.3, span: 0.7, ease: 'outBack' },
      bot: { delay: 0.35, span: 0.65, ease: 'spring' },
      b1: { delay: 0.35, span: 0.65, ease: 'spring' },
    },
    'inserted>idle': { dash: { delay: 0.4, span: 0.6 } },
  },
}));
