/** @mc-source  Open externally → opened — the arrow flies out of the box and a check lands inside. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'external',
  title: 'External Link',
  category: 'navigation',
  tier: 'paid',
  tags: ['external', 'external link', 'open', 'new tab', 'new window', 'launch', 'link', 'opened'],
  states: ['idle', 'opened'],
  revert: { opened: 1600 },
  duration: 520,
  parts: {
    box: { d: 'M 18 13 L 18 19 A 2 2 0 0 1 16 21 L 5 21 A 2 2 0 0 1 3 19 L 3 8 A 2 2 0 0 1 5 6 L 11 6' },
    head: { d: poly([15, 3], [21, 3], [21, 9]), opened: { x: 4, y: -4, opacity: 0 } },
    shaft: { d: line(10, 14, 21, 3), opened: { x: 4, y: -4, opacity: 0, draw: 0.4 } },
    check: { d: poly([6.5, 13.5], [9.3, 16.3], [14.5, 11]), draw: 0, opened: { draw: 1 } },
  },
  transitions: {
    'idle>opened': {
      head: { span: 0.45, ease: 'in' },
      shaft: { span: 0.45, ease: 'in' },
      check: { delay: 0.35, span: 0.65, ease: 'out', pop: 0.15 },
    },
    'opened>idle': {
      check: { span: 0.35 },
      head: { delay: 0.25, span: 0.75, ease: 'outBack' },
      shaft: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
  },
}));
