/** @mc-source  Vine: short ↔ climbing — the vine winds up the post and a leaf unfurls at each turn. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// Winding S-curve around the post at x = 12, crossing it every 6 units.
const path = blob([[12, 21.5], [9, 18.5], [12, 15.5], [15, 12.5], [12, 9.5], [9, 6.5], [12, 3.5]], { closed: false });
// Leaf from (x, y) along (dx, dy).
const leaf = (x, y, dx, dy) => {
  const nx = -dy * 0.32, ny = dx * 0.32;
  return blob([[x, y, 0], [x + dx / 2 + nx, y + dy / 2 + ny], [x + dx, y + dy, 0], [x + dx / 2 - nx, y + dy / 2 - ny]]);
};
// Leaves on the outside of each turn.
const leaves = [[8.6, 18.3, -3.6, -2], [15.4, 12.3, 3.6, -2], [8.6, 6.3, -3.6, -2]];
const SHORT = 0.5;

export default registerMorpCon(defineMorpCon({
  name: 'vine',
  title: 'Vine',
  category: 'outdoors',
  tier: 'paid',
  tags: ['vine', 'ivy', 'climb', 'creeper', 'grow'],
  states: ['short', 'climbing'],
  duration: 650,
  parts: {
    post: { d: line(12, 3, 12, 21.5) },
    vine: { d: path, draw: SHORT, climbing: { draw: 1 } },
    ...Object.fromEntries(leaves.map(([x, y, dx, dy], i) => [`l${i}`, {
      d: leaf(x, y, dx, dy), origin: [x, y], scale: i < 2 ? 1 : 0, climbing: { scale: 1 },
    }])),
  },
  transitions: {
    'short>climbing': {
      vine: { span: 0.75, ease: 'out' },
      l2: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'climbing>short': {
      l2: { span: 0.35 },
      vine: { delay: 0.1, span: 0.8, ease: 'inOut' },
    },
  },
}));
