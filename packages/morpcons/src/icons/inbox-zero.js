/** @mc-source  Inbox Zero: idle ↔ cleared — the last letter slides up out of the tray and a check draws in its place. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'inbox-zero',
  title: 'Inbox Zero',
  category: 'inbox',
  tier: 'paid',
  tags: ['inbox zero', 'all done', 'empty inbox', 'caught up', 'clean', 'done'],
  states: ['idle', 'cleared'],
  duration: 640,
  parts: {
    tray: { d: 'M 5.45 5.11 L 2 12 L 2 18 A 2 2 0 0 0 4 20 L 20 20 A 2 2 0 0 0 22 18 L 22 12 L 18.55 5.11 A 2 2 0 0 0 16.76 4 L 7.24 4 A 2 2 0 0 0 5.45 5.11 Z' },
    well: { d: poly([2, 12], [8, 12], [10, 15], [14, 15], [16, 12], [22, 12]) },
    letter: { d: 'M 8.5 11 L 8.5 7.5 L 15.5 7.5 L 15.5 11', cleared: { y: -6, opacity: 0 } },
    check: { d: poly([9, 8.6], [11, 10.6], [15, 6.6]), draw: 0, cleared: { draw: 1 } },
  },
  transitions: {
    'idle>cleared': {
      letter: { span: 0.5, ease: 'in' },
      check: { delay: 0.5, span: 0.4, ease: 'out' },
      well: { delay: 0.85, span: 0.15, pop: 0.04 },
    },
    'cleared>idle': {
      check: { span: 0.35 },
      letter: { delay: 0.3, span: 0.6, ease: 'out' },
    },
  },
}));
