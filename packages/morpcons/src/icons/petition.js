/** @mc-source  Petition: open ↔ signed — the scroll's three blank lines turn into scribbled signatures one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const SCROLL = 'M 19 17 V 5 A 2 2 0 0 0 17 3 H 4 M 8 21 H 20 A 2 2 0 0 0 22 19 V 18 A 1 1 0 0 0 21 17 H 11 A 1 1 0 0 0 10 18 V 19 A 2 2 0 1 1 6 19 V 5 A 2 2 0 1 0 2 5 V 7 A 1 1 0 0 0 3 8 H 6';
const blank = (y) => `M 9.5 ${y} C 11.5 ${y} 13.5 ${y} 15.5 ${y}`;
const sig = (y) => `M 9.5 ${y + 0.8} C 11 ${y - 3} 11.8 ${y + 3} 15.5 ${y - 0.6}`;
const row = (y) => ({ d: blank(y), opacity: 0.4, signed: { d: sig(y), opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'petition',
  title: 'Petition',
  category: 'community',
  tier: 'paid',
  tags: ['petition', 'sign', 'campaign', 'cause', 'signatures', 'activism'],
  states: ['open', 'signed'],
  duration: 900,
  parts: {
    scroll: { d: SCROLL },
    a: row(7.5),
    b: row(10.8),
    c: row(14),
  },
  timing: {
    a: { span: 0.45, ease: 'outBack' },
    b: { delay: 0.27, span: 0.45, ease: 'outBack' },
    c: { delay: 0.55, span: 0.45, ease: 'outBack' },
  },
}));
