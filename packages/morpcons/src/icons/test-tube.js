/** @mc-source  Test Tube: empty ↔ filled — liquid rises in the tube and a small bubble pops at the surface. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// Drawn upright, every part turned 40° around the center.
const TILT = { rotate: 40 };
const liquid = (top) => `M 9.5 ${top} L 9.5 18 A 2.5 2.5 0 0 0 14.5 18 L 14.5 ${top} Z`;

export default registerMorpCon(defineMorpCon({
  name: 'test-tube',
  title: 'Test Tube',
  category: 'lab',
  tier: 'free',
  tags: ['test', 'tube', 'sample', 'chemistry', 'lab'],
  states: ['empty', 'filled'],
  duration: 560,
  parts: {
    tube: { d: 'M 9.5 3 L 9.5 18 A 2.5 2.5 0 0 0 14.5 18 L 14.5 3', ...TILT },
    rim: { d: line(7.5, 3, 16.5, 3), ...TILT },
    liquid: { d: liquid(18), ...TILT, opacity: 0, fill: 1, filled: { d: liquid(12), opacity: 1, fill: 1 } },
    bubble: { d: circle(12, 11, 0.4), ...TILT, fill: 1, opacity: 0, filled: { d: circle(12, 8.6, 1), opacity: 0 } },
  },
  transitions: {
    'empty>filled': {
      liquid: { span: 0.75, ease: 'out' },
      bubble: { delay: 0.55, span: 0.45, flash: 1, ease: 'out' },
    },
    'filled>empty': { liquid: { span: 0.7, ease: 'in' } },
  },
}));
