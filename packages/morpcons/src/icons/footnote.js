/** @mc-source  Footnote: hidden ↔ shown — a small 1 pops up after the first word on the page and a short note line draws in at the page foot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'footnote',
  title: 'Footnote',
  category: 'text',
  tier: 'paid',
  tags: ['footnote', 'endnote', 'reference', 'note', 'citation', 'superscript'],
  states: ['hidden', 'shown'],
  duration: 620,
  parts: {
    page: { d: rect(4, 2, 16, 20, 2) },
    word: { d: line(7.5, 7, 12, 7) },
    l2: { d: line(7.5, 11, 16.5, 11) },
    l3: { d: line(7.5, 15, 13.5, 15) },
    num: { d: 'M 14.5 5.5 L 16 4.5 L 16 9', origin: [15.3, 9], opacity: 0, scale: 0, y: 3, shown: { opacity: 1, scale: 1, y: 0 } },
    note: { d: line(7.5, 19, 11.5, 19), draw: 0, shown: { draw: 1 } },
  },
  transitions: {
    'hidden>shown': {
      num: { span: 0.55, ease: 'outBack', pop: 0.15 },
      note: { delay: 0.4, span: 0.5, ease: 'out' },
    },
    'shown>hidden': {
      note: { span: 0.4, ease: 'in' },
      num: { delay: 0.3, span: 0.5, ease: 'in' },
    },
  },
}));
