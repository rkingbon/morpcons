/** @mc-source  T-Shirt: folded ↔ unfolded — the sleeves fold out from the folded square and the body drops to full length. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const tee = (s) => `M ${s.n1} ${s.t} L ${s.a} ${s.sh} L ${s.b} ${s.sl} L ${s.c} ${s.sl2} L ${s.c} ${s.bt} L ${24 - s.c} ${s.bt} L ${24 - s.c} ${s.sl2} L ${24 - s.b} ${s.sl} L ${24 - s.a} ${s.sh} L ${24 - s.n1} ${s.t} Q 12 ${s.t + 3} ${s.n1} ${s.t} Z`;
const OPEN = { n1: 9, t: 3, a: 3, sh: 6.5, b: 4.6, sl: 10.6, c: 7, sl2: 9.6, bt: 21 };
const FOLD = { n1: 9, t: 5.5, a: 4.5, sh: 7, b: 4.5, sl: 9.6, c: 4.5, sl2: 9.6, bt: 19 };
const fold = (x) => ({ d: line(x, 8.5, x, 19), unfolded: { d: line(x, 9.6, x, 21), opacity: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 't-shirt',
  title: 'T-Shirt',
  category: 'retail',
  tier: 'paid',
  tags: ['t-shirt', 'shirt', 'clothing', 'apparel', 'tee'],
  states: ['folded', 'unfolded'],
  duration: 700,
  parts: {
    body: { d: tee(FOLD), unfolded: { d: tee(OPEN) } },
    f1: fold(8),
    f2: fold(16),
  },
  timing: { body: { ease: 'outBack' }, f1: { span: 0.4 }, f2: { span: 0.4 } },
  transitions: {
    'unfolded>folded': { body: { ease: 'inOut' }, f1: { delay: 0.5, span: 0.5 }, f2: { delay: 0.5, span: 0.5 } },
  },
}));
