/** @mc-source  Square Root: idle ↔ solved — the radical's roof extends over the x and the x folds flat into a short line. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'square-root',
  title: 'Square Root',
  category: 'math',
  tier: 'paid',
  tags: ['square root', 'radical', 'root', 'sqrt', 'math'],
  states: ['idle', 'solved'],
  duration: 680,
  parts: {
    tick: { d: poly([2.5, 13], [5, 11.5], [8.5, 20], [12, 4]), solved: { d: poly([2.5, 13.5], [5, 12], [8.5, 20], [11.5, 5]) } },
    roof: { d: line(12, 4, 14, 4), solved: { d: line(11.5, 5, 21.5, 5) } },
    xa: { d: line(14, 9, 20, 17), solved: { d: line(14, 13, 19.5, 13) } },
    xb: { d: line(20, 9, 14, 17), solved: { d: line(19.5, 13, 14, 13) } },
  },
  timing: {
    tick: { span: 0.4, ease: 'out' },
    roof: { delay: 0.1, span: 0.55, ease: 'out' },
    xa: { delay: 0.45, span: 0.55, ease: 'outBack' },
    xb: { delay: 0.45, span: 0.55, ease: 'outBack' },
  },
  transitions: {
    'solved>idle': { xa: { delay: 0 }, xb: { delay: 0 }, roof: { delay: 0.35, span: 0.55 }, tick: { delay: 0.45, span: 0.5 } },
  },
}));
