/** @mc-source  Money Bag: empty ↔ full — the slack sack swells round, the tuft wobbles and a dollar sign draws on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

const full = [[10, 7.5, 0], [7, 10], [4.5, 15], [6, 19.5], [12, 21], [18, 19.5], [19.5, 15], [17, 10], [14, 7.5, 0]];
const slack = [[10.2, 7.5, 0], [8.8, 10.5], [7, 15.5], [7.6, 19.6], [12, 21], [16.4, 19.6], [17, 15.5], [15.2, 10.5], [13.8, 7.5, 0]];
const f = (n) => Math.round(n * 1000) / 1000;
const dollar = (cx, cy, k) => {
  const p = (x, y) => `${f(cx + (x - 12) * k)} ${f(cy + (y - 12) * k)}`;
  return `M ${p(15, 9.2)} C ${p(14.5, 8.2)} ${p(13.4, 7.6)} ${p(12, 7.6)} C ${p(10.3, 7.6)} ${p(9.1, 8.5)} ${p(9.1, 9.9)} C ${p(9.1, 12.7)} ${p(14.9, 11.3)} ${p(14.9, 14.1)} C ${p(14.9, 15.5)} ${p(13.7, 16.4)} ${p(12, 16.4)} C ${p(10.6, 16.4)} ${p(9.5, 15.8)} ${p(9, 14.8)} M ${p(12, 5.8)} L ${p(12, 18.2)}`;
};

export default registerMorpCon(defineMorpCon({
  name: 'money-bag',
  title: 'Money Bag',
  category: 'money',
  tier: 'free',
  tags: ['money bag', 'sack', 'funds', 'prize', 'wealth'],
  states: ['empty', 'full'],
  duration: 620,
  parts: {
    bag: { d: blob(slack), full: { d: blob(full) } },
    tuft: { d: 'M 10 7.5 L 8.5 3.5 L 15.5 3.5 L 14 7.5', origin: [12, 7.5] },
    sign: { d: dollar(12, 14.8, 0.55), draw: 0, full: { draw: 1 } },
  },
  transitions: {
    'empty>full': { bag: { span: 0.6, ease: 'outBack' }, tuft: { delay: 0.3, span: 0.7, wiggle: 12 }, sign: { delay: 0.45, span: 0.55, ease: 'out' } },
    'full>empty': { sign: { span: 0.35 }, bag: { delay: 0.2, span: 0.7, ease: 'inOut' } },
  },
}));
