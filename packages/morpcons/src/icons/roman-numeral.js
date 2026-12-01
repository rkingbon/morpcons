/** @mc-source  Roman Numeral: arabic ↔ roman — the 4's three strokes swing apart and settle as I and V. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'roman-numeral',
  title: 'Roman Numeral',
  category: 'type',
  tier: 'paid',
  tags: ['roman numeral', 'numerals', 'iv', 'classic', 'number', 'chapter'],
  states: ['arabic', 'roman'],
  duration: 600,
  parts: {
    // 4's diagonal → I
    diag: { d: line(13, 4, 5, 15.5), roman: { d: line(5.5, 4.5, 5.5, 19.5) } },
    // 4's crossbar → V left stroke
    bar: { d: line(5, 15.5, 19, 15.5), roman: { d: line(11, 4.5, 15.5, 19.5) } },
    // 4's stem → V right stroke
    stem: { d: line(14.5, 9, 14.5, 20), roman: { d: line(20, 4.5, 15.5, 19.5) } },
  },
  timing: {
    diag: { span: 0.8, ease: 'outBack' },
    bar: { delay: 0.1, span: 0.9, ease: 'outBack' },
    stem: { delay: 0.05, span: 0.85, ease: 'outBack' },
  },
}));
