/** @mc-source  Branch: bare ↔ leafy — the bare twig's stubs fade as leaves sprout along it from base to tip. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const twig = blob([[3.5, 20.5], [8.6, 15.8], [13, 12.8], [17, 8.8], [20.5, 4.5]], { closed: false });
// Pointed leaf from (x, y) along (dx, dy).
const leaf = (x, y, dx, dy) => {
  const nx = -dy * 0.3, ny = dx * 0.3;
  return blob([[x, y, 0], [x + dx / 2 + nx, y + dy / 2 + ny], [x + dx, y + dy, 0], [x + dx / 2 - nx, y + dy / 2 - ny]]);
};
// Leaves alternate sides, base to tip.
const leaves = [[8.6, 15.8, 0.4, -5.4], [13, 12.8, 5, 1], [17, 8.8, 0.4, -5.4]];
const stubs = [[8.6, 15.8, 0.2, -2.6], [13, 12.8, 2.5, 0.5]];

export default registerMorpCon(defineMorpCon({
  name: 'branch',
  title: 'Branch',
  category: 'outdoors',
  tier: 'paid',
  tags: ['branch', 'twig', 'leaves', 'spring', 'tree'],
  states: ['bare', 'leafy'],
  duration: 650,
  parts: {
    twig: { d: twig },
    ...Object.fromEntries(stubs.map(([x, y, dx, dy], i) => [`s${i}`, {
      d: line(x, y, x + dx, y + dy), leafy: { opacity: 0 },
    }])),
    ...Object.fromEntries(leaves.map(([x, y, dx, dy], i) => [`l${i}`, {
      d: leaf(x, y, dx, dy), origin: [x, y], scale: 0, opacity: 0, leafy: { scale: 1, opacity: 1 },
    }])),
  },
  transitions: {
    'bare>leafy': {
      s0: { span: 0.3 }, s1: { delay: 0.2, span: 0.3 },
      l0: { delay: 0.1, span: 0.5, ease: 'outBack' }, l1: { delay: 0.3, span: 0.5, ease: 'outBack' },
      l2: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'leafy>bare': {
      l2: { span: 0.4, ease: 'in' }, l1: { delay: 0.15, span: 0.4, ease: 'in' }, l0: { delay: 0.3, span: 0.4, ease: 'in' },
      s0: { delay: 0.6, span: 0.4 }, s1: { delay: 0.5, span: 0.4 },
    },
  },
}));
