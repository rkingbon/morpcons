/** @mc-source  Move Into: idle ↔ moved — the arrow slides through the open side of the box, the box glides to center and its open side closes behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

// box x 10..20, y 4..20 with an opening on the left between y a and b
const box = (a, b) =>
  `M 10 ${a} L 10 6 C 10 4.9 10.9 4 12 4 L 18 4 C 19.1 4 20 4.9 20 6 L 20 18 C 20 19.1 19.1 20 18 20 L 12 20 C 10.9 20 10 19.1 10 18 L 10 ${b}`;

export default registerMorpCon(defineMorpCon({
  name: 'move-into',
  title: 'Move Into',
  category: 'pointers',
  tier: 'paid',
  tags: ['move to', 'move into', 'transfer', 'put', 'place', 'file'],
  states: ['idle', 'moved'],
  duration: 640,
  parts: {
    box: { d: box(8.5, 15.5), moved: { d: box(12, 12), x: -3 } },
    shaft: { d: line(2.5, 12, 8, 12), moved: { d: line(9.5, 12, 14.5, 12) } },
    head: { d: poly([5, 9], [8, 12], [5, 15]), moved: { d: poly([12, 9.5], [14.5, 12], [12, 14.5]) } },
  },
  transitions: {
    'idle>moved': {
      shaft: { span: 0.6, ease: 'inOut' },
      head: { span: 0.6, ease: 'inOut' },
      box: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
    'moved>idle': {
      box: { span: 0.55, ease: 'inOut' },
      shaft: { delay: 0.35, span: 0.65, ease: 'inOut' },
      head: { delay: 0.35, span: 0.65, ease: 'inOut' },
    },
  },
}));
