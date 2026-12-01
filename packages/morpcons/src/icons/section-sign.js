/** @mc-source  Section Sign: hidden ↔ shown — the text lines step right and a § draws its two stacked loops beside them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const DX = -4.5;
const upper = [[15, 5.8], [12.2, 4], [9.2, 5.6], [10, 8.2], [14, 10], [15, 12.4], [13.4, 14.2]];
const lower = upper.map(([x, y]) => [24 - x, 24 - y]);
const sign = (pts) => blob(pts.map(([x, y]) => [x + DX, y]), { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'section-sign',
  title: 'Section Sign',
  category: 'type',
  tier: 'paid',
  tags: ['section', 'legal', 'paragraph', 'clause', 'law', 'sign'],
  states: ['hidden', 'shown'],
  duration: 620,
  parts: {
    upper: { d: sign(upper), draw: 0, shown: { draw: 1 } },
    lower: { d: sign(lower), draw: 0, shown: { draw: 1 } },
    line1: { d: line(4, 10, 20, 10), shown: { d: line(14.5, 10, 20, 10) } },
    line2: { d: line(4, 14, 16, 14), shown: { d: line(14.5, 14, 18, 14) } },
  },
  timing: {
    line1: { span: 0.5 },
    line2: { delay: 0.05, span: 0.5 },
    upper: { delay: 0.3, span: 0.45, ease: 'linear' },
    lower: { delay: 0.55, span: 0.45, ease: 'out' },
  },
  transitions: {
    'shown>hidden': {
      lower: { span: 0.4, ease: 'in' },
      upper: { delay: 0.15, span: 0.4, ease: 'in' },
      line1: { delay: 0.45, span: 0.55 },
      line2: { delay: 0.5, span: 0.5 },
    },
  },
}));
