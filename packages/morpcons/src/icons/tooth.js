/** @mc-source  Tooth: idle ↔ clean — a brush stroke swipes across the crown, a shine draws in and a sparkle pops. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, sparkle } from '../shapes.js';

const tooth =
  'M 7.5 3 C 4.8 3 3.5 5.2 3.5 7.8 C 3.5 10.6 5.2 12.2 5.6 14.6 L 6.6 19.6 C 6.9 21.2 8.9 21.2 9.2 19.6 L 10 15.6 C 10.4 14 13.6 14 14 15.6 L 14.8 19.6 C 15.1 21.2 17.1 21.2 17.4 19.6 L 18.4 14.6 C 18.8 12.2 20.5 10.6 20.5 7.8 C 20.5 5.2 19.2 3 16.5 3 C 14.8 3 13.6 4 12 4 C 10.4 4 9.2 3 7.5 3 Z';

export default registerMorpCon(defineMorpCon({
  name: 'tooth',
  title: 'Tooth',
  category: 'health',
  tier: 'paid',
  tags: ['tooth', 'dental', 'dentist', 'teeth', 'clean'],
  states: ['idle', 'clean'],
  duration: 620,
  parts: {
    tooth: { d: tooth },
    swipe: { d: line(6.5, 9, 17.5, 9), opacity: 0, draw: 0, clean: { draw: 1 } },
    shine: { d: blob([[7, 9.5], [7.4, 7.4], [9, 6.3]], { closed: false }), draw: 0, clean: { draw: 1 } },
    spark: { d: sparkle(15, 8.5, 2.4, 0.75), origin: [15, 8.5], fill: 1, scale: 0, rotate: -45, clean: { scale: 1, rotate: 0 } },
  },
  transitions: {
    'idle>clean': {
      swipe: { span: 0.55, flash: 1, ease: 'out' },
      shine: { delay: 0.35, span: 0.45, ease: 'out' },
      spark: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'clean>idle': { spark: { span: 0.4 }, shine: { delay: 0.15, span: 0.45 } },
  },
}));
