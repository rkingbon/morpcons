/** @mc-source  Assignment: assigned ↔ submitted — the worksheet slides down into the tray, its lines clear and a check appears. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'assignment',
  title: 'Assignment',
  category: 'learning',
  tier: 'paid',
  tags: ['assignment', 'homework', 'submit', 'task', 'coursework'],
  states: ['assigned', 'submitted'],
  revert: { submitted: 1800 },
  duration: 560,
  parts: {
    hide: { role: 'mask', d: rect(1, 14, 22, 9), fill: 1 },
    page: { d: rect(6, 2.5, 12, 16, 2), mask: 'hide', submitted: { d: rect(6, 6.5, 12, 16, 2) } },
    l1: { d: line(9, 6.5, 15, 6.5), submitted: { d: line(9, 10.5, 15, 10.5), draw: 0 } },
    l2: { d: line(9, 10, 13, 10), submitted: { d: line(9, 14, 13, 14), draw: 0 } },
    check: { d: poly([9.3, 10.8], [11.2, 12.6], [14.8, 9]), draw: 0, submitted: { draw: 1 } },
    tray: { d: poly([3, 15], [8, 15], [9.5, 17.5], [14.5, 17.5], [16, 15], [21, 15]) },
    bin: { d: 'M 3 15 L 3 19 A 2 2 0 0 0 5 21 L 19 21 A 2 2 0 0 0 21 19 L 21 15' },
  },
  transitions: {
    'assigned>submitted': {
      l1: { span: 0.45 },
      l2: { span: 0.4 },
      page: { span: 0.6, ease: 'inOut' },
      bin: { delay: 0.45, span: 0.4, hop: 0.8 },
      tray: { delay: 0.45, span: 0.4, hop: 0.8 },
      check: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'submitted>assigned': {
      check: { span: 0.35 },
      page: { delay: 0.2, span: 0.6, ease: 'outBack' },
      l1: { delay: 0.45, span: 0.55, ease: 'out' },
      l2: { delay: 0.55, span: 0.45, ease: 'out' },
    },
  },
}));
