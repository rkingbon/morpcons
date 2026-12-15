/** @mc-source  Easy Read: standard ↔ easy — four dense text lines slide into two short ones as a picture box draws in beside them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const std = [[3, 5, 21, 5], [3, 9.7, 21, 9.7], [3, 14.3, 21, 14.3], [3, 19, 15, 19]];
const easy = [[15.5, 9.5, 21, 9.5], [15.5, 14.5, 19.5, 14.5], [15.5, 14.5, 19.5, 14.5], [15.5, 14.5, 17, 14.5]];

const lines = {};
std.forEach((r, i) => {
  lines[`l${i}`] = { d: line(...r), easy: { d: line(...easy[i]), opacity: i < 2 ? 1 : 0 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'easy-read',
  title: 'Easy Read',
  category: 'inclusive',
  tier: 'paid',
  tags: ['easy read', 'plain language', 'simple', 'cognitive', 'clarity', 'summary'],
  states: ['standard', 'easy'],
  duration: 600,
  parts: {
    ...lines,
    box: { d: rect(3, 5.5, 9.5, 13, 2), draw: 0, easy: { draw: 1 } },
    sun: { d: circle(6.4, 9.2, 1.1), fill: 1, origin: [6.4, 9.2], scale: 0, easy: { scale: 1 } },
    hill: { d: poly([3.5, 16.5], [8, 12.5], [12, 16]), draw: 0, easy: { draw: 1 } },
  },
  transitions: {
    'standard>easy': {
      l0: { span: 0.6 }, l1: { delay: 0.05, span: 0.6 }, l2: { delay: 0.1, span: 0.55 }, l3: { delay: 0.1, span: 0.55 },
      box: { delay: 0.35, span: 0.65, ease: 'out' },
      hill: { delay: 0.6, span: 0.4, ease: 'out' },
      sun: { delay: 0.7, span: 0.3, ease: 'outBack' },
    },
    'easy>standard': {
      sun: { span: 0.25 }, hill: { span: 0.3 }, box: { span: 0.45, ease: 'in' },
      l0: { delay: 0.2, span: 0.7 }, l1: { delay: 0.25, span: 0.7 }, l2: { delay: 0.3, span: 0.7 }, l3: { delay: 0.3, span: 0.7 },
    },
  },
}));
