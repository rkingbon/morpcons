/** @mc-source  Link Bank Account: unlinked ↔ linked — under the bank, two loose chain halves swing level and lock together. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const cols = [7, 12, 17];

export default registerMorpCon(defineMorpCon({
  name: 'bank-link',
  title: 'Link Bank Account',
  category: 'money',
  tier: 'paid',
  tags: ['link account', 'connect bank', 'open banking', 'sync', 'integration'],
  states: ['unlinked', 'linked'],
  duration: 560,
  parts: {
    roof: { d: polygon([4, 6.5], [12, 2.5], [20, 6.5]) },
    ...Object.fromEntries(cols.map((x, i) => [`c${i}`, { d: line(x, 8.5, x, 10.5) }])),
    base: { d: line(4, 12.5, 20, 12.5) },
    left: { d: 'M 10.5 20 L 7.25 20 A 2.25 2.25 0 0 1 7.25 15.5 L 10.5 15.5', origin: [5, 17.75], rotate: 14, x: -1, linked: { rotate: 0, x: 0 } },
    right: { d: 'M 13.5 15.5 L 16.75 15.5 A 2.25 2.25 0 0 1 16.75 20 L 13.5 20', origin: [19, 17.75], rotate: -14, x: 1, linked: { rotate: 0, x: 0 } },
    bar: { d: line(12, 17.75, 12, 17.75), opacity: 0, linked: { d: line(9.5, 17.75, 14.5, 17.75), opacity: 1 } },
  },
  transitions: {
    'unlinked>linked': {
      left: { span: 0.7, ease: 'outBack' }, right: { span: 0.7, ease: 'outBack' },
      bar: { delay: 0.55, span: 0.45, ease: 'out', pop: 0.2 },
    },
    'linked>unlinked': { bar: { span: 0.35 }, left: { delay: 0.2, span: 0.8, ease: 'outBack' }, right: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
}));
