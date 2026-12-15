/** @mc-source  Vertical Align: top ↔ middle ↔ bottom — the text block slides down its frame. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'vertical-align',
  title: 'Vertical Align',
  category: 'text',
  tier: 'paid',
  tags: ['vertical align', 'valign', 'top', 'middle', 'bottom', 'position'],
  states: ['top', 'middle', 'bottom'],
  duration: 500,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 2.5) },
    l1: { d: line(7, 7, 17, 7), middle: { y: 3.25 }, bottom: { y: 6.5 } },
    l2: { d: line(7, 10.5, 14, 10.5), middle: { y: 3.25 }, bottom: { y: 6.5 } },
  },
  timing: {
    l1: { span: 0.8, ease: 'outBack' },
    l2: { delay: 0.1, span: 0.8, ease: 'outBack' },
  },
}));
