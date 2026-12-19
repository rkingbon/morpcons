/** @mc-source  Tree View: collapsed ↔ expanded — the parent row's caret turns down and two indented child rows open beneath it, pushing the next row lower. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const right = (y) => poly([4, y - 2.2], [6.2, y], [4, y + 2.2]);
const down = (y) => poly([3, y - 1.1], [5.2, y + 1.1], [7.4, y - 1.1]);
const kid = (y) => ({ d: line(12, y, 20, y), opacity: 0, draw: 0, expanded: { opacity: 1, draw: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'tree-view',
  title: 'Tree View',
  category: 'layout',
  tier: 'paid',
  tags: ['tree', 'nested', 'hierarchy', 'folders', 'outline', 'explorer'],
  states: ['collapsed', 'expanded'],
  duration: 620,
  parts: {
    caret1: { d: right(8.5), expanded: { d: down(4.5) } },
    text1: { d: line(10, 8.5, 20, 8.5), expanded: { d: line(10, 4.5, 20, 4.5) } },
    kid1: kid(9.5),
    kid2: kid(14.5),
    caret2: { d: right(15.5), expanded: { d: right(19.5) } },
    text2: { d: line(10, 15.5, 17, 15.5), expanded: { d: line(10, 19.5, 17, 19.5) } },
  },
  timing: {
    caret1: { span: 0.45, ease: 'outBack' },
    text1: { span: 0.45 },
    caret2: { span: 0.5 },
    text2: { span: 0.5 },
    kid1: { delay: 0.35, span: 0.45, ease: 'out' },
    kid2: { delay: 0.5, span: 0.45, ease: 'out' },
  },
  transitions: {
    'expanded>collapsed': {
      kid1: { delay: 0, span: 0.35, ease: 'in' }, kid2: { delay: 0, span: 0.35, ease: 'in' },
      caret1: { delay: 0.3, span: 0.6 }, text1: { delay: 0.3, span: 0.6 }, caret2: { delay: 0.3, span: 0.6 }, text2: { delay: 0.3, span: 0.6 },
    },
  },
}));
