/** @mc-source  Divide: idle ↔ divided — the two dots spring apart vertically from the bar, which stretches wider. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'divide',
  title: 'Divide',
  category: 'math',
  tier: 'free',
  tags: ['divide', 'division', 'obelus', 'operator', 'split'],
  states: ['idle', 'divided'],
  duration: 560,
  parts: {
    bar: { d: line(7, 12, 17, 12), divided: { d: line(3, 12, 21, 12) } },
    top: { d: circle(12, 7.5, 0.9), fill: 1, divided: { y: -3.5 } },
    bottom: { d: circle(12, 16.5, 0.9), fill: 1, divided: { y: 3.5 } },
  },
  timing: {
    bar: { span: 0.6, ease: 'outBack' },
    top: { delay: 0.1, span: 0.9, ease: 'spring' },
    bottom: { delay: 0.1, span: 0.9, ease: 'spring' },
  },
}));
