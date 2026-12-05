/** @mc-source  Tic-Tac-Toe: empty ↔ won — three O marks pop into the diagonal cells one after another, then a line strikes through them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const a = 8.7, b = 15.3;
const mark = (c) => ({ d: circle(c, c, 1.4), origin: [c, c], opacity: 0, scale: 0.2, won: { opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'tic-tac-toe',
  title: 'Tic-Tac-Toe',
  category: 'games',
  tier: 'paid',
  tags: ['tic', 'tac', 'toe', 'noughts', 'crosses', 'grid'],
  states: ['empty', 'won'],
  duration: 700,
  parts: {
    v1: { d: line(a, 2.5, a, 21.5) },
    v2: { d: line(b, 2.5, b, 21.5) },
    h1: { d: line(2.5, a, 21.5, a) },
    h2: { d: line(2.5, b, 21.5, b) },
    m1: mark(5.4),
    m2: mark(12),
    m3: mark(18.6),
    strike: { d: line(3, 3, 21, 21), draw: 0, won: { draw: 1 } },
  },
  transitions: {
    'empty>won': {
      m1: { span: 0.3, ease: 'outBack' }, m2: { delay: 0.15, span: 0.3, ease: 'outBack' }, m3: { delay: 0.3, span: 0.3, ease: 'outBack' },
      strike: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'won>empty': { strike: { span: 0.4 }, m1: { delay: 0.3, span: 0.5 }, m2: { delay: 0.3, span: 0.5 }, m3: { delay: 0.3, span: 0.5 } },
  },
}));
