/** @mc-source  Input Language: latin ↔ other — the A key turns on its side of the keyboard and comes up as a Cyrillic И. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'input-language',
  title: 'Input Language',
  category: 'type',
  tier: 'paid',
  tags: ['input language', 'keyboard layout', 'language', 'ime', 'switch', 'alphabet'],
  states: ['latin', 'other'],
  duration: 560,
  parts: {
    board: { d: rect(3, 5, 18, 14, 3) },
    // A: legs as a 4-point stroke (apex doubled); И: stem, diagonal, stem
    glyph: {
      d: poly([9.5, 16], [12, 8.5], [12, 8.5], [14.5, 16]),
      other: { d: poly([9.5, 8.5], [9.5, 16], [14.5, 8.5], [14.5, 16]) },
    },
    bar: { d: line(10.5, 13.5, 13.5, 13.5), other: { d: line(12, 13.5, 12, 13.5), opacity: 0 } },
  },
  timing: {
    glyph: { span: 0.85, pop: -0.35, ease: 'inOut' },
    bar: { span: 0.6 },
    board: { delay: 0.1, span: 0.7, pop: 0.05 },
  },
}));
