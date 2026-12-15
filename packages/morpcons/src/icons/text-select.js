/** @mc-source  Text Select: idle ↔ selected — the I-beam drags from the start of the text down to the end of the second line while a highlight band grows behind both lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// I-beam: stem with short serifs, centred on (x, y), 7 tall.
const beam = (x, y) =>
  `M ${x - 1.5} ${y - 3.5} L ${x + 1.5} ${y - 3.5} M ${x} ${y - 3.5} L ${x} ${y + 3.5} M ${x - 1.5} ${y + 3.5} L ${x + 1.5} ${y + 3.5}`;

export default registerMorpCon(defineMorpCon({
  name: 'text-select',
  title: 'Text Select',
  category: 'cursors',
  tier: 'paid',
  tags: ['text select', 'highlight', 'select text', 'copy', 'drag', 'caret'],
  states: ['idle', 'selected'],
  duration: 600,
  parts: {
    band1: { d: rect(8, 5, 4, 4, 2), opacity: 0, fill: 1, selected: { d: rect(8, 5, 13, 4, 2), opacity: 0.3 } },
    band2: { d: rect(8, 11.5, 4, 4, 2), opacity: 0, fill: 1, selected: { d: rect(8, 11.5, 7.5, 4, 2), opacity: 0.3 } },
    l1: { d: line(9, 7, 20, 7) },
    l2: { d: line(9, 13.5, 14.5, 13.5) },
    l3: { d: line(9, 19.5, 14.5, 19.5) },
    beam: { d: beam(4.5, 7.5), selected: { d: beam(18.5, 15) } },
  },
  transitions: {
    'idle>selected': {
      beam: { span: 0.75, ease: 'inOut' },
      band1: { delay: 0.1, span: 0.5, ease: 'out' },
      band2: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'selected>idle': {
      band2: { span: 0.5 },
      band1: { delay: 0.25, span: 0.5 },
      beam: { delay: 0.1, span: 0.9, ease: 'inOut' },
    },
  },
}));
