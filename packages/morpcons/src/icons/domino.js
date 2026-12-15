/** @mc-source  Domino: standing → toppled — the tiles tip over one after another, each knocking the next. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const X = [1.5, 6.5, 11.5];
const tile = (x) => `${rect(x, 12.5, 3, 7.5, 1)} ${line(x, 16.25, x + 3, 16.25)}`;
const falls = [40, 60, 90];

export default registerMorpCon(defineMorpCon({
  name: 'domino',
  title: 'Domino',
  category: 'games',
  tier: 'paid',
  tags: ['domino', 'tiles', 'chain', 'topple'],
  states: ['standing', 'toppled'],
  duration: 760,
  parts: Object.fromEntries(X.map((x, i) => [`t${i}`, { d: tile(x), origin: [x + 3, 20], toppled: { rotate: falls[i] } }])),
  transitions: {
    'standing>toppled': { t0: { span: 0.4, ease: 'in' }, t1: { delay: 0.3, span: 0.4, ease: 'in' }, t2: { delay: 0.6, span: 0.4, ease: 'in' } },
    'toppled>standing': { t2: { span: 0.45, ease: 'outBack' }, t1: { delay: 0.25, span: 0.45, ease: 'outBack' }, t0: { delay: 0.5, span: 0.5, ease: 'outBack' } },
  },
}));
