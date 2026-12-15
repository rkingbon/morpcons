/** @mc-source  Call Transfer: idle → transferred — the forward arrow shoots off to the right and a check lands in its place. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const handset =
  'M 22 16.92 L 22 19.92 A 2 2 0 0 1 19.82 21.92 A 19.79 19.79 0 0 1 11.19 18.85 A 19.5 19.5 0 0 1 5.19 12.85 A 19.79 19.79 0 0 1 2.12 4.18 A 2 2 0 0 1 4.11 2 L 7.11 2 A 2 2 0 0 1 9.11 3.72 A 12.84 12.84 0 0 0 9.81 6.53 A 2 2 0 0 1 9.36 8.64 L 8.09 9.91 A 16 16 0 0 0 14.09 15.91 L 15.36 14.64 A 2 2 0 0 1 17.47 14.19 A 12.84 12.84 0 0 0 20.28 14.89 A 2 2 0 0 1 22 16.92 Z';

export default registerMorpCon(defineMorpCon({
  name: 'call-transfer',
  title: 'Call Transfer',
  category: 'messaging',
  tier: 'paid',
  tags: ['transfer call', 'forward call', 'redirect', 'phone', 'switch', 'call'],
  states: ['idle', 'transferred'],
  revert: { transferred: 1600 },
  duration: 600,
  parts: {
    handset: { d: handset },
    shaft: { d: line(14, 6, 22, 6), transferred: { d: line(21, 6, 22, 6), x: 3, opacity: 0 } },
    head: { d: poly([18, 2], [22, 6], [18, 10]), transferred: { x: 4, opacity: 0 } },
    check: { d: poly([14, 6], [17, 9], [22, 3.5]), draw: 0, transferred: { draw: 1 } },
  },
  transitions: {
    'idle>transferred': {
      shaft: { span: 0.5, ease: 'in' }, head: { span: 0.5, ease: 'in' },
      check: { delay: 0.42, span: 0.58, ease: 'out', pop: 0.15 },
    },
    'transferred>idle': {
      check: { span: 0.4 },
      shaft: { delay: 0.3, span: 0.7, ease: 'out' }, head: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
