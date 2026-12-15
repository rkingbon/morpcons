/** @mc-source  Drop Cap: off ↔ on — the paragraph's first letter grows and drops to span three lines while those lines slide right to make room. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// an A: two legs and a crossbar
const A = (x, y, w, h) =>
  `M ${x} ${y + h} L ${x + w / 2} ${y} L ${x + w} ${y + h} M ${x + w * 0.22} ${y + h * 0.64} L ${x + w * 0.78} ${y + h * 0.64}`;
const YS = [4.5, 9.5, 14.5];

export default registerMorpCon(defineMorpCon({
  name: 'drop-cap',
  title: 'Drop Cap',
  category: 'text',
  tier: 'paid',
  tags: ['drop cap', 'initial', 'first letter', 'typography', 'editorial', 'magazine'],
  states: ['off', 'on'],
  duration: 620,
  parts: {
    cap: { d: A(3, 2.5, 4.6, 4.5), on: { d: A(2.5, 3, 8, 12) } },
    l0: { d: line(10, YS[0], 21, YS[0]), on: { d: line(14, YS[0], 21, YS[0]) } },
    l1: { d: line(3, YS[1], 21, YS[1]), on: { d: line(14, YS[1], 21, YS[1]) } },
    l2: { d: line(3, YS[2], 21, YS[2]), on: { d: line(14, YS[2], 21, YS[2]) } },
    l3: { d: line(3, 19.5, 17, 19.5) },
  },
  timing: {
    cap: { span: 0.75, ease: 'outBack' },
    l0: { span: 0.55 },
    l1: { delay: 0.08, span: 0.55 },
    l2: { delay: 0.16, span: 0.55 },
  },
}));
