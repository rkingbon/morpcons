/** @mc-source  Ledger: open ↔ balanced — the uneven entries on both pages even out and a total line rules under each column. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const pageL = 'M 12 6.5 C 10 4.8 6.5 4.2 2.5 4.5 L 2.5 18.5 C 6.5 18.2 10 18.8 12 20.5';
const pageR = 'M 12 6.5 C 14 4.8 17.5 4.2 21.5 4.5 L 21.5 18.5 C 17.5 18.2 14 18.8 12 20.5';

export default registerMorpCon(defineMorpCon({
  name: 'ledger',
  title: 'Ledger',
  category: 'money',
  tier: 'paid',
  tags: ['ledger', 'accounting', 'bookkeeping', 'books', 'journal'],
  states: ['open', 'balanced'],
  duration: 600,
  parts: {
    pageL: { d: pageL },
    pageR: { d: pageR },
    spine: { d: line(12, 6.5, 12, 20.5) },
    a1: { d: line(5.5, 8.5, 9.5, 8.5), balanced: { d: line(5.5, 8.5, 9, 8.5) } },
    a2: { d: line(5.5, 12, 7.5, 12), balanced: { d: line(5.5, 12, 9, 12) } },
    b1: { d: line(14.5, 8.5, 16.5, 8.5), balanced: { d: line(15, 8.5, 18.5, 8.5) } },
    b2: { d: line(14.5, 12, 18.5, 12), balanced: { d: line(15, 12, 18.5, 12) } },
    totL: { d: line(5.5, 15.3, 9, 15.3), draw: 0, balanced: { draw: 1 } },
    totR: { d: line(15, 15.3, 18.5, 15.3), draw: 0, balanced: { draw: 1 } },
  },
  transitions: {
    'open>balanced': {
      ...Object.fromEntries(['a1', 'a2', 'b1', 'b2'].map((k) => [k, { span: 0.55, ease: 'outBack' }])),
      totL: { delay: 0.5, span: 0.4, ease: 'out' }, totR: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'balanced>open': { totL: { span: 0.35 }, totR: { span: 0.35 }, ...Object.fromEntries(['a1', 'a2', 'b1', 'b2'].map((k) => [k, { delay: 0.3, span: 0.7 }])) },
  },
}));
