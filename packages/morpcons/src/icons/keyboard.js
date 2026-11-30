/** @mc-source  Keyboard visible ↔ hidden — the keyboard folds up and a chevron drops below it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const keys = (pts) => pts.map(([x, y]) => `M ${x} ${y} L ${x + 0.01} ${y}`).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'keyboard',
  title: 'Keyboard',
  category: 'hardware',
  tier: 'paid',
  tags: ['keyboard', 'type', 'input', 'keys', 'hide keyboard', 'show keyboard', 'visible', 'hidden'],
  states: ['visible', 'hidden'],
  duration: 480,
  parts: {
    frame: { d: rect(2, 4.5, 20, 15, 2), hidden: { d: rect(2, 2.5, 20, 12.5, 2) } },
    row1: { d: keys([[6, 8.5], [10, 8.5], [14, 8.5], [18, 8.5]]), hidden: { y: -2 } },
    row2: { d: keys([[8, 12], [12, 12], [16, 12]]), hidden: { y: -3.5, opacity: 0 } },
    space: { d: line(7, 16, 17, 16), hidden: { y: -5 } },
    chevron: { d: poly([8.5, 18.5], [12, 21.5], [15.5, 18.5]), draw: 0, y: -1.5, hidden: { draw: 1, y: 0 } },
  },
  timing: { row2: { span: 0.5 } },
  transitions: {
    'visible>hidden': { chevron: { delay: 0.55, span: 0.45, ease: 'out' }, row2: { span: 0.35 } },
    'hidden>visible': {
      chevron: { span: 0.3, ease: 'in' },
      frame: { delay: 0.2, span: 0.8, ease: 'outBack' },
      row1: { delay: 0.2, span: 0.8, ease: 'outBack' },
      row2: { delay: 0.4, span: 0.6 },
      space: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
