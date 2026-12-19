/** @mc-source  Documents Stack: single ↔ stacked — the page shrinks forward as two more pages fan out behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const page = (l, t, r, b, f) =>
  `M ${r - f} ${t} L ${l + 2} ${t} A 2 2 0 0 0 ${l} ${t + 2} L ${l} ${b - 2} A 2 2 0 0 0 ${l + 2} ${b} L ${r - 2} ${b} A 2 2 0 0 0 ${r} ${b - 2} L ${r} ${t + f} Z`;
const fold = (t, r, f) => `M ${r - f} ${t} L ${r - f} ${t + f - 1.5} A 1.5 1.5 0 0 0 ${r - f + 1.5} ${t + f} L ${r} ${t + f}`;
const edge = (l, t, b, r) => `M ${l} ${b} L ${l} ${t + 2} A 2 2 0 0 1 ${l + 2} ${t} L ${r} ${t}`;
const SINGLE = edge(5, 3, 17, 14);

export default registerMorpCon(defineMorpCon({
  name: 'file-stack',
  title: 'Documents Stack',
  category: 'documents',
  tier: 'paid',
  tags: ['documents', 'pages', 'stack', 'multiple files', 'batch'],
  states: ['single', 'stacked'],
  duration: 600,
  parts: {
    back2: { d: SINGLE, opacity: 0, stacked: { d: edge(3, 2, 15.5, 14.5), opacity: 1 } },
    back1: { d: SINGLE, opacity: 0, stacked: { d: edge(5.75, 4.75, 18.5, 17), opacity: 1 } },
    page: { d: page(5, 3, 19, 21, 5), stacked: { d: page(8.5, 7.5, 20.5, 21.5, 4) } },
    fold: { d: fold(3, 19, 5), stacked: { d: fold(7.5, 20.5, 4) } },
    l1: { d: line(8.5, 12.5, 15.5, 12.5), stacked: { d: line(11.5, 14.5, 17.5, 14.5) } },
    l2: { d: line(8.5, 16.5, 13, 16.5), stacked: { d: line(11.5, 18, 15, 18) } },
  },
  timing: { back1: { delay: 0.1, span: 0.9, ease: 'outBack' }, back2: { delay: 0.2, span: 0.8, ease: 'outBack' } },
}));
