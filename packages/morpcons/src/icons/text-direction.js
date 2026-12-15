/** @mc-source  Text Direction: ltr ↔ rtl — under the pilcrow the arrowhead folds away at the right end and pops open at the left, so the arrow now points the other way. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'text-direction',
  title: 'Text Direction',
  category: 'text',
  tier: 'paid',
  tags: ['text direction', 'rtl', 'ltr', 'right to left', 'language', 'bidi'],
  states: ['ltr', 'rtl'],
  duration: 620,
  parts: {
    bowl: { d: 'M 17 3 H 11 C 5.6 3 5.6 11 11 11 H 13' },
    s1: { d: line(13, 3, 13, 14) },
    s2: { d: line(17, 3, 17, 14) },
    shaft: { d: line(4, 19, 20, 19), origin: [12, 19] },
    right: { d: poly([17, 16], [20, 19], [17, 22]), origin: [20, 19], rtl: { scale: 0, opacity: 0 } },
    left: { d: poly([7, 16], [4, 19], [7, 22]), origin: [4, 19], scale: 0, opacity: 0, rtl: { scale: 1, opacity: 1 } },
  },
  transitions: {
    'ltr>rtl': {
      right: { span: 0.4, ease: 'in' },
      shaft: { span: 0.8, pop: -0.12 },
      left: { delay: 0.35, span: 0.6, ease: 'outBack' },
    },
    'rtl>ltr': {
      left: { span: 0.4, ease: 'in' },
      shaft: { span: 0.8, pop: -0.12 },
      right: { delay: 0.35, span: 0.6, ease: 'outBack' },
    },
  },
}));
