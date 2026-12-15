/** @mc-source  Line Numbers: hidden ↔ shown — a gutter rule slides in from the left, pushing the text lines over, and the numbers 1 2 3 pop in beside them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const YS = [5, 12, 19];
const one = (y) => `M 3.4 ${y - 1} L 5 ${y - 2.2} V ${y + 2.2}`;
const two = (y) => `M 3.2 ${y - 1.1} Q 3.6 ${y - 2.3} 4.7 ${y - 2.3} Q 6.1 ${y - 2.2} 5.9 ${y - 0.8} L 3.2 ${y + 2.2} H 6`;
const three = (y) => `M 3.2 ${y - 2.2} H 6 L 4.3 ${y - 0.2} Q 6.3 ${y} 6.1 ${y + 1.2} Q 5.8 ${y + 2.4} 4.4 ${y + 2.3} Q 3.6 ${y + 2.2} 3.2 ${y + 1.7}`;
const LENS = [21, 18, 20];
const num = (d, y) => ({ d, origin: [4.6, y], opacity: 0, scale: 0.4, shown: { opacity: 1, scale: 1 } });

const parts = {
  rule: { d: line(8.5, 3, 8.5, 21), x: -7, opacity: 0, shown: { x: 0, opacity: 1 } },
  n1: num(one(YS[0]), YS[0]),
  n2: num(two(YS[1]), YS[1]),
  n3: num(three(YS[2]), YS[2]),
};
YS.forEach((y, i) => {
  parts[`l${i}`] = { d: line(3, y, LENS[i], y), shown: { d: line(12, y, LENS[i], y) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'gutter',
  title: 'Line Numbers',
  category: 'text',
  tier: 'paid',
  tags: ['line numbers', 'gutter', 'lines', 'code', 'editor', 'numbering'],
  states: ['hidden', 'shown'],
  duration: 640,
  parts,
  timing: {
    rule: { span: 0.5, ease: 'out' },
    l0: { span: 0.5, ease: 'out' }, l1: { delay: 0.05, span: 0.5, ease: 'out' }, l2: { delay: 0.1, span: 0.5, ease: 'out' },
    n1: { delay: 0.35, span: 0.5, ease: 'outBack' },
    n2: { delay: 0.45, span: 0.5, ease: 'outBack' },
    n3: { delay: 0.55, span: 0.45, ease: 'outBack' },
  },
  transitions: {
    'shown>hidden': {
      n1: { delay: 0, span: 0.4 }, n2: { delay: 0, span: 0.4 }, n3: { delay: 0, span: 0.4 },
      rule: { delay: 0.3, span: 0.7 }, l0: { delay: 0.3, span: 0.7 }, l1: { delay: 0.3, span: 0.7 }, l2: { delay: 0.3, span: 0.7 },
    },
  },
}));
