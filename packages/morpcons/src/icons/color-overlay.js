/** @mc-source  Color Overlay: off ↔ on — a tinted sheet slides down over the page of text and settles across it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'color-overlay',
  title: 'Color Overlay',
  category: 'inclusive',
  tier: 'paid',
  tags: ['color overlay', 'reading overlay', 'dyslexia', 'tint', 'irlen', 'reading aid'],
  states: ['off', 'on'],
  duration: 600,
  parts: {
    page: { d: rect(4, 2, 16, 20, 2) },
    l1: { d: line(7.5, 7, 16.5, 7) },
    l2: { d: line(7.5, 11, 16.5, 11) },
    l3: { d: line(7.5, 15, 13.5, 15) },
    sheet: { d: rect(4, 2, 16, 3, 1.5), fill: 1, opacity: 0, on: { d: rect(4, 2, 16, 20, 2), opacity: 0.3 } },
    edge: { d: line(5, 3.5, 19, 3.5), opacity: 0, on: { d: line(5, 20.5, 19, 20.5), opacity: 0 } },
  },
  transitions: {
    'off>on': { sheet: { span: 0.85, ease: 'out' }, edge: { span: 0.85, ease: 'out', flash: 1 } },
    'on>off': { sheet: { span: 0.75, ease: 'inOut' }, edge: { span: 0.75, flash: 1 } },
  },
}));
