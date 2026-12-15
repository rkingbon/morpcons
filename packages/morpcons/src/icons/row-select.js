/** @mc-source  Row Select: idle ↔ selected — the middle row thickens into a solid highlight bar and its bullet turns into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'row-select',
  title: 'Row Select',
  category: 'cursors',
  tier: 'paid',
  tags: ['row select', 'table', 'select row', 'highlight', 'list', 'record'],
  states: ['idle', 'selected'],
  duration: 480,
  parts: {
    dot1: { d: circle(4.5, 5, 1), fill: 1 },
    row1: { d: line(10.5, 5, 21, 5) },
    dot2: { d: circle(4.5, 12, 1), fill: 1, origin: [4.5, 12], selected: { opacity: 0, scale: 0.5 } },
    check: { d: poly([3, 12], [5, 14], [8, 10]), draw: 0, selected: { draw: 1 } },
    row2: { d: rect(10.5, 12, 10.5, 0, 0), selected: { d: rect(10.5, 9.75, 10.5, 4.5, 1.5), fill: 1 } },
    dot3: { d: circle(4.5, 19, 1), fill: 1 },
    row3: { d: line(10.5, 19, 17, 19) },
  },
  transitions: {
    'idle>selected': {
      row2: { span: 0.6, ease: 'out' },
      dot2: { span: 0.35 },
      check: { delay: 0.35, span: 0.65, ease: 'out', pop: 0.15 },
    },
    'selected>idle': {
      check: { span: 0.4 },
      dot2: { delay: 0.3, span: 0.5 },
      row2: { delay: 0.2, span: 0.8 },
    },
  },
}));
