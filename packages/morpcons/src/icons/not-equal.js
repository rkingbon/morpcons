/** @mc-source  Not Equal: equal ↔ not-equal — a slash draws diagonally through the equals bars. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'not-equal',
  title: 'Not Equal',
  category: 'math',
  tier: 'paid',
  tags: ['not equal', 'different', 'inequality', 'compare', 'operator'],
  states: ['equal', 'not-equal'],
  duration: 520,
  parts: {
    top: { d: line(5, 9.5, 19, 9.5), 'not-equal': { d: line(4, 9, 20, 9) } },
    bottom: { d: line(5, 14.5, 19, 14.5), 'not-equal': { d: line(4, 15, 20, 15) } },
    slash: { d: line(16.5, 4, 7.5, 20), draw: 0, 'not-equal': { draw: 1 } },
  },
  timing: {
    top: { span: 0.45, ease: 'out' },
    bottom: { span: 0.45, ease: 'out' },
    slash: { delay: 0.2, span: 0.8, ease: 'out' },
  },
}));
