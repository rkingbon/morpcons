/** @mc-source  Back to Top: hidden → shown — the button rises into place under the top bar and its arrow nudges up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'back-to-top',
  title: 'Back to Top',
  category: 'pointers',
  tier: 'paid',
  tags: ['back to top', 'scroll top', 'top', 'up', 'page', 'return'],
  states: ['hidden', 'shown'],
  duration: 560,
  parts: {
    bar: { d: line(7, 3.5, 17, 3.5), opacity: 0.4, shown: { opacity: 1 } },
    ring: { d: circle(12, 14, 7), y: 2, opacity: 0.4, shown: { y: 0, opacity: 1 } },
    shaft: { d: line(12, 17.5, 12, 10.5), y: 2, opacity: 0.4, shown: { y: 0, opacity: 1 } },
    head: { d: poly([9, 13.5], [12, 10.5], [15, 13.5]), y: 2, opacity: 0.4, shown: { y: 0, opacity: 1 } },
  },
  transitions: {
    'hidden>shown': {
      ring: { span: 0.7, ease: 'outBack' },
      shaft: { delay: 0.1, span: 0.7, ease: 'outBack' },
      head: { delay: 0.15, span: 0.85, ease: 'out', hop: 1.5 },
      bar: { delay: 0.4, span: 0.6 },
    },
    'shown>hidden': {
      head: { span: 0.7 },
      shaft: { span: 0.7 },
      ring: { delay: 0.1, span: 0.9 },
      bar: { span: 0.6 },
    },
  },
}));
