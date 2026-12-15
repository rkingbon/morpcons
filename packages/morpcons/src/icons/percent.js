/** @mc-source  Percent: idle ↔ applied — the two circles roll along the slash to opposite ends and pulse. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'percent',
  title: 'Percent',
  category: 'math',
  tier: 'free',
  tags: ['percent', 'percentage', 'rate', 'ratio', 'discount'],
  states: ['idle', 'applied'],
  duration: 600,
  parts: {
    slash: { d: line(19, 5, 5, 19) },
    a: { d: circle(7.5, 7.5, 2.5), origin: [7.5, 7.5], applied: { x: 3.2, y: -3.2, scale: 0.72 } },
    b: { d: circle(16.5, 16.5, 2.5), origin: [16.5, 16.5], applied: { x: -3.2, y: 3.2, scale: 0.72 } },
  },
  timing: {
    a: { span: 0.85, ease: 'inOut', pop: 0.25 },
    b: { delay: 0.1, span: 0.85, ease: 'inOut', pop: 0.25 },
  },
}));
