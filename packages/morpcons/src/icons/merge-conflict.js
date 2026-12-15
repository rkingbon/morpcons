/** @mc-source  Merge Conflict: conflicted ↔ resolved — the head-on arrows lose their cross, swing upright and run side by side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'merge-conflict',
  title: 'Merge Conflict',
  category: 'developer',
  tier: 'paid',
  tags: ['conflict', 'merge', 'resolve', 'git', 'clash', 'rebase'],
  states: ['conflicted', 'resolved'],
  duration: 600,
  parts: {
    // Each arrow is drawn upright; in the conflict it is short and turned a quarter to face the other.
    stemL: { d: line(5.25, 14.75, 5.25, 9.25), origin: [5.25, 12], rotate: 90, resolved: { d: line(7.5, 20, 7.5, 5), rotate: 0 } },
    headL: { d: poly([2.25, 12.25], [5.25, 9.25], [8.25, 12.25]), origin: [5.25, 12], rotate: 90, resolved: { d: poly([4.5, 8], [7.5, 5], [10.5, 8]), rotate: 0 } },
    stemR: { d: line(18.75, 14.75, 18.75, 9.25), origin: [18.75, 12], rotate: -90, resolved: { d: line(16.5, 20, 16.5, 5), rotate: 0 } },
    headR: { d: poly([15.75, 12.25], [18.75, 9.25], [21.75, 12.25]), origin: [18.75, 12], rotate: -90, resolved: { d: poly([13.5, 8], [16.5, 5], [19.5, 8]), rotate: 0 } },
    x0: { d: line(10.5, 10.5, 13.5, 13.5), origin: [12, 12], resolved: { scale: 0, opacity: 0 } },
    x1: { d: line(13.5, 10.5, 10.5, 13.5), origin: [12, 12], resolved: { scale: 0, opacity: 0 } },
  },
  transitions: {
    'conflicted>resolved': {
      x0: { span: 0.35, ease: 'in' }, x1: { span: 0.35, ease: 'in' },
      stemL: { delay: 0.2, span: 0.8 }, headL: { delay: 0.2, span: 0.8 },
      stemR: { delay: 0.2, span: 0.8 }, headR: { delay: 0.2, span: 0.8 },
    },
    'resolved>conflicted': {
      stemL: { span: 0.75 }, headL: { span: 0.75 }, stemR: { span: 0.75 }, headR: { span: 0.75 },
      x0: { delay: 0.6, span: 0.4, ease: 'outBack', shake: 0.8 }, x1: { delay: 0.6, span: 0.4, ease: 'outBack', shake: 0.8 },
    },
  },
}));
