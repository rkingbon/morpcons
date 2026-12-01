/** @mc-source  Sparkline: flat ↔ rising — the flat zigzag stretches upward to the right and an end dot pops at the peak. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'sparkline',
  title: 'Sparkline',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['sparkline', 'mini chart', 'trend', 'inline', 'metric'],
  states: ['flat', 'rising'],
  duration: 560,
  parts: {
    line: {
      d: poly([2.5, 12.5], [6, 10.5], [9.5, 14], [13, 11], [16.5, 13.5], [20, 11.5]),
      rising: { d: poly([2.5, 18], [6, 15], [9.5, 16.5], [13, 11], [16.5, 12.5], [20, 6]) },
    },
    dot: { d: circle(20, 11.5, 1.5), fill: 1, scale: 0, origin: [20, 11.5], rising: { d: circle(20, 6, 1.5), scale: 1 } },
  },
  transitions: {
    'flat>rising': { line: { span: 0.75, ease: 'outBack' }, dot: { delay: 0.55, span: 0.45, ease: 'outBack', pop: 0.25 } },
    'rising>flat': { dot: { span: 0.35 }, line: { delay: 0.15, span: 0.85 } },
  },
}));
