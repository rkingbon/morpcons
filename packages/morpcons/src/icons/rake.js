/** @mc-source  Rake: idle ↔ raking — the rake pulls sideways and a small pile of leaves gathers in front of its tines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const O = [9, 14];
const pull = { x: -1.5, rotate: -6 };
const swing = { span: 0.7, ease: 'outBack' };
const tineX = [3.5, 7.2, 10.8, 14.5];
const leaf = (x, y, len = 4.4) => blob([[x - len / 2, y, 0], [x, y - 0.9], [x + len / 2, y, 0], [x, y + 0.9]]);
const leaves = [[19, 20.5], [18.6, 17.6], [21, 18.4]];

export default registerMorpCon(defineMorpCon({
  name: 'rake',
  title: 'Rake',
  category: 'outdoors',
  tier: 'paid',
  tags: ['rake', 'leaves', 'autumn', 'garden', 'yard'],
  states: ['idle', 'raking'],
  duration: 600,
  parts: {
    handle: { d: line(16.5, 2.5, 9, 13.5), origin: O, raking: pull },
    head: { d: line(3.5, 14, 14.5, 14), origin: O, raking: pull },
    ...Object.fromEntries(tineX.map((x, i) => [`t${i}`, { d: line(x, 14, x, 18.5), origin: O, raking: pull }])),
    ...Object.fromEntries(leaves.map(([x, y], i) => [`l${i}`, {
      d: leaf(x, y), origin: [x, y], scale: 0, opacity: 0, rotate: -30, raking: { scale: 1, opacity: 1, rotate: i * 40 - 30 },
    }])),
  },
  transitions: {
    'idle>raking': {
      handle: swing, head: swing, t0: swing, t1: swing, t2: swing, t3: swing,
      l0: { delay: 0.35, span: 0.5, ease: 'outBack' }, l1: { delay: 0.45, span: 0.5, ease: 'outBack' }, l2: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
    'raking>idle': {
      l2: { span: 0.3, ease: 'in' }, l1: { delay: 0.05, span: 0.3, ease: 'in' }, l0: { delay: 0.1, span: 0.3, ease: 'in' },
      handle: { delay: 0.2, span: 0.8 }, head: { delay: 0.2, span: 0.8 }, t0: { delay: 0.2, span: 0.8 }, t1: { delay: 0.2, span: 0.8 },
      t2: { delay: 0.2, span: 0.8 }, t3: { delay: 0.2, span: 0.8 },
    },
  },
}));
