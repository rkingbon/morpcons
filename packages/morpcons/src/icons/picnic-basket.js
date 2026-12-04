/** @mc-source  Picnic Basket: closed ↔ open — the two lid flaps flip up, the handle drops away and a baguette pokes out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts, line, rect } from '../shapes.js';

const handle = (k) => blob([[7.5, 11], [8.5, 6.5 + k], [12, 5 + k], [15.5, 6.5 + k], [16.5, 11]], { closed: false });
// Baguette: a tilted capsule.
const A = (-40 * Math.PI) / 180;
const loaf = (dy) => blob(ellipsePts(0, 0, 5, 1.7, 8, 0).map(([x, y]) => [
  12.5 + x * Math.cos(A) - y * Math.sin(A), 6.5 + dy + x * Math.sin(A) + y * Math.cos(A),
]));

export default registerMorpCon(defineMorpCon({
  name: 'picnic-basket',
  title: 'Picnic Basket',
  category: 'outdoors',
  tier: 'paid',
  tags: ['picnic', 'basket', 'park', 'lunch', 'outing'],
  states: ['closed', 'open'],
  duration: 560,
  parts: {
    body: { d: rect(4, 11, 16, 9.5, 2.5) },
    handle: { d: handle(0), draw: 1, open: { d: handle(4), draw: 0, opacity: 0 } },
    flapL: { d: line(4, 11, 12, 11), open: { d: line(4, 11, 2.5, 5.5) } },
    flapR: { d: line(20, 11, 12, 11), open: { d: line(20, 11, 21.5, 5.5) } },
    loaf: { d: loaf(4), opacity: 0, open: { d: loaf(0), opacity: 1 } },
  },
  transitions: {
    'closed>open': {
      handle: { span: 0.4, ease: 'in' },
      flapL: { delay: 0.2, span: 0.6, ease: 'outBack' },
      flapR: { delay: 0.28, span: 0.6, ease: 'outBack' },
      loaf: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
    'open>closed': {
      loaf: { span: 0.45, ease: 'in' },
      flapL: { delay: 0.2, span: 0.6, ease: 'inOut' },
      flapR: { delay: 0.2, span: 0.6, ease: 'inOut' },
      handle: { delay: 0.6, span: 0.4, ease: 'out' },
    },
  },
}));
