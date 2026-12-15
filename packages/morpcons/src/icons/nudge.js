/** @mc-source  Nudge: idle → nudged — the small arrow taps the box and the box shifts one step to the right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'nudge',
  title: 'Nudge',
  category: 'pointers',
  tier: 'paid',
  tags: ['nudge', 'shift', 'move by one', 'step', 'keyboard move', 'offset'],
  states: ['idle', 'nudged'],
  duration: 560,
  parts: {
    box: { d: rect(9.5, 7, 8, 10, 2), nudged: { x: 3 } },
    shaft: { d: line(2.5, 12, 6.5, 12), nudged: { x: 3 } },
    head: { d: poly([4.5, 9.5], [6.5, 12], [4.5, 14.5]), nudged: { x: 3 } },
  },
  transitions: {
    'idle>nudged': {
      shaft: { span: 0.4, ease: 'in' },
      head: { span: 0.4, ease: 'in' },
      box: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'nudged>idle': {
      box: { span: 0.6, ease: 'inOut' },
      shaft: { delay: 0.3, span: 0.7, ease: 'inOut' },
      head: { delay: 0.3, span: 0.7, ease: 'inOut' },
    },
  },
}));
