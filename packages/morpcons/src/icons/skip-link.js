/** @mc-source  Skip Link: hidden ↔ focused — the content shifts aside and an arrow jumps from the header straight past the divider into the content. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const stem = line(7.5, 5.8, 7.5, 17);

export default registerMorpCon(defineMorpCon({
  name: 'skip-link',
  title: 'Skip Link',
  category: 'inclusive',
  tier: 'paid',
  tags: ['skip link', 'skip to content', 'keyboard', 'navigation', 'bypass', 'web'],
  states: ['hidden', 'focused'],
  duration: 560,
  parts: {
    gap: { role: 'mask', d: stem, maskWidth: 2.4, draw: 0, focused: { draw: 1 } },
    frame: { d: rect(3, 3, 18, 18, 2.5) },
    divider: { d: line(3, 9, 21, 9), mask: 'gap' },
    head: { d: line(6.5, 6, 13, 6), focused: { d: line(11, 6, 17.5, 6) } },
    c1: { d: line(6.5, 13, 17.5, 13), focused: { d: line(11, 13, 17.5, 13) } },
    c2: { d: line(6.5, 17, 14.5, 17), focused: { d: line(11, 17, 15.5, 17) } },
    stem: { d: stem, draw: 0, focused: { draw: 1 } },
    tip: { d: poly([5.3, 14.8], [7.5, 17], [9.7, 14.8]), origin: [7.5, 17], opacity: 0, scale: 0.4, focused: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'hidden>focused': {
      head: { span: 0.45 }, c1: { span: 0.45 }, c2: { delay: 0.05, span: 0.45 },
      stem: { delay: 0.3, span: 0.5, ease: 'out' }, gap: { delay: 0.3, span: 0.5, ease: 'out' },
      tip: { delay: 0.65, span: 0.35, ease: 'outBack', hop: -0.8 },
    },
    'focused>hidden': {
      tip: { span: 0.3 }, stem: { span: 0.45, ease: 'in' }, gap: { span: 0.45, ease: 'in' },
      head: { delay: 0.35, span: 0.65 }, c1: { delay: 0.35, span: 0.65 }, c2: { delay: 0.4, span: 0.6 },
    },
  },
}));
