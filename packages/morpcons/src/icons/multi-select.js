/** @mc-source  Multi Select: single ↔ multiple — the checked box shrinks to the front and two more boxes fan out behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

// visible part of a box peeking out behind: left stub, top edge, right edge (rounded corners)
const back = (x, y, s, r = 2.5) =>
  `M ${x} ${y + r + 0.5} L ${x} ${y + r} Q ${x} ${y} ${x + r} ${y} L ${x + s - r} ${y} Q ${x + s} ${y} ${x + s} ${y + r} L ${x + s} ${y + s - 3.5}`;

const O = 3.5; // offset between stacked boxes
export default registerMorpCon(defineMorpCon({
  name: 'multi-select',
  title: 'Multi Select',
  category: 'cursors',
  tier: 'paid',
  tags: ['multi select', 'multiple', 'bulk', 'selection', 'many', 'checkboxes'],
  states: ['single', 'multiple'],
  duration: 560,
  parts: {
    box: { d: rect(3.5, 3.5, 17, 17, 3), multiple: { d: rect(3, 10, 11, 11, 2.5) } },
    check: { d: poly([8, 12], [10.8, 14.8], [16, 9.5]), multiple: { d: poly([5.8, 15.5], [7.8, 17.5], [11.2, 14]) } },
    mid: { d: back(3, 10, 11), opacity: 0, multiple: { d: back(3 + O, 10 - O, 11), opacity: 1 } },
    far: { d: back(3, 10, 11), opacity: 0, multiple: { d: back(3 + 2 * O, 10 - 2 * O, 11), opacity: 1 } },
  },
  transitions: {
    'single>multiple': {
      box: { span: 0.55, ease: 'inOut' },
      check: { span: 0.55, ease: 'inOut' },
      mid: { delay: 0.4, span: 0.5, ease: 'outBack' },
      far: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'multiple>single': {
      far: { span: 0.4 },
      mid: { delay: 0.1, span: 0.4 },
      box: { delay: 0.3, span: 0.7, ease: 'outBack' },
      check: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));
