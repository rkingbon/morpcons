/** @mc-source  Snap: off ↔ on — the magnet kicks and pulls a loose, tilted box onto the grid corner where it squares up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'snap',
  title: 'Snap',
  category: 'creative',
  tier: 'paid',
  tags: ['snap', 'grid', 'magnet', 'align'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    gridH: { d: line(3, 12, 21, 12), opacity: 0.45, on: { opacity: 1 } },
    gridV: { d: line(12, 3, 12, 21), opacity: 0.45, on: { opacity: 1 } },
    box: { d: rect(14.5, 3.5, 6, 6, 1), origin: [17.5, 6.5], rotate: 14, on: { d: rect(12, 12, 7, 7, 1), rotate: 0 } },
    magnet: { d: 'M 3.5 15 L 3.5 18 Q 3.5 21 6.5 21 Q 9.5 21 9.5 18 L 9.5 15', origin: [6.5, 18], on: { rotate: -12 } },
  },
  transitions: {
    'off>on': {
      magnet: { span: 0.35, ease: 'outBack' },
      box: { delay: 0.2, span: 0.8, ease: 'outBack' },
      gridH: { delay: 0.6, span: 0.4 },
      gridV: { delay: 0.6, span: 0.4 },
    },
  },
}));
