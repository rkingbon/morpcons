/** @mc-source  Cairn: fallen ↔ stacked — the scattered stones lift one by one and settle into a balanced stack. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts, line } from '../shapes.js';

// Each stone is a slightly flat-bottomed pebble; `stacked` is drawn in place,
// `fallen` moves and tips it with x / y / rotate around its own center.
const stone = (cx, cy, rx, ry) => blob(ellipsePts(cx, cy, rx, ry, 8).map(([x, y]) => [x, y > cy ? cy + (y - cy) * 0.85 : y]));
const stones = [
  // [cx, cy, rx, ry] stacked, [dx, dy, rot] fallen
  [[12, 17.3, 5, 1.9], [-4.6, 0, 0]],
  [[12, 13.3, 3.7, 1.6], [5.8, 4.3, 0]],
  [[12, 9.8, 2.6, 1.3], [0.8, 4.8, 8]],
  [[12, 7, 1.3, 1.1], [-5.5, 7.6, 0]],
];

export default registerMorpCon(defineMorpCon({
  name: 'cairn',
  title: 'Cairn',
  category: 'outdoors',
  tier: 'paid',
  tags: ['cairn', 'stones', 'balance', 'zen', 'trail'],
  states: ['fallen', 'stacked'],
  duration: 650,
  parts: {
    ground: { d: line(3, 21, 21, 21) },
    ...Object.fromEntries(stones.map(([[cx, cy, rx, ry], [dx, dy, r]], i) => [`s${i}`, {
      d: stone(cx, cy, rx, ry), origin: [cx, cy], x: dx, y: dy, rotate: r,
      stacked: { x: 0, y: 0, rotate: 0 },
    }])),
  },
  transitions: {
    'fallen>stacked': {
      s0: { span: 0.4, ease: 'out' },
      s1: { delay: 0.15, span: 0.4, ease: 'outBack' },
      s2: { delay: 0.32, span: 0.4, ease: 'outBack' },
      s3: { delay: 0.5, span: 0.5, ease: 'outBack', hop: 1 },
    },
    'stacked>fallen': {
      s3: { span: 0.5, ease: 'in' },
      s2: { delay: 0.1, span: 0.55, ease: 'in' },
      s1: { delay: 0.2, span: 0.6, ease: 'in' },
      s0: { delay: 0.35, span: 0.5, ease: 'out' },
    },
  },
}));
