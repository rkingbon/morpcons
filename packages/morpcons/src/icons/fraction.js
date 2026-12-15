/** @mc-source  Fraction: whole ↔ split — a square block splits along a horizontal bar, its halves shrinking into a numerator block above and a denominator block below. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'fraction',
  title: 'Fraction',
  category: 'math',
  tier: 'paid',
  tags: ['fraction', 'ratio', 'part', 'numerator', 'denominator'],
  states: ['whole', 'split'],
  duration: 640,
  parts: {
    top: { d: rect(6, 5, 12, 7, 1.5), split: { d: rect(9, 3, 6, 6, 1.5) } },
    bottom: { d: rect(6, 12, 12, 7, 1.5), split: { d: rect(9, 15, 6, 6, 1.5) } },
    bar: { d: line(6, 12, 18, 12), split: { d: line(3, 12, 21, 12) } },
  },
  timing: {
    bar: { span: 0.6, ease: 'outBack' },
    top: { delay: 0.1, span: 0.85, ease: 'spring' },
    bottom: { delay: 0.1, span: 0.85, ease: 'spring' },
  },
}));
