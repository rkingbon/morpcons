/** @mc-source  Installments: one → two → three → four — the next quarter of the ring lights up with each payment; from four it resets. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const dollar = (k) => {
  const p = (x, y) => `${f(12 + (x - 12) * k)} ${f(12 + (y - 12) * k)}`;
  return `M ${p(15, 9.2)} C ${p(14.5, 8.2)} ${p(13.4, 7.6)} ${p(12, 7.6)} C ${p(10.3, 7.6)} ${p(9.1, 8.5)} ${p(9.1, 9.9)} C ${p(9.1, 12.7)} ${p(14.9, 11.3)} ${p(14.9, 14.1)} C ${p(14.9, 15.5)} ${p(13.7, 16.4)} ${p(12, 16.4)} C ${p(10.6, 16.4)} ${p(9.5, 15.8)} ${p(9, 14.8)} M ${p(12, 5.8)} L ${p(12, 18.2)}`;
};
const states = ['one', 'two', 'three', 'four'];
const dim = 0.3;
const segs = {};
for (let i = 0; i < 4; i++) {
  const a0 = -90 + i * 90 + 9, a1 = -90 + (i + 1) * 90 - 9;
  const seg = { d: arc(12, 12, 9, a0, a1), origin: [12, 12] };
  states.forEach((s, j) => { seg[s] = { opacity: j >= i ? 1 : dim }; });
  segs[`s${i}`] = seg;
}

export default registerMorpCon(defineMorpCon({
  name: 'installments',
  title: 'Installments',
  category: 'money',
  tier: 'paid',
  tags: ['installments', 'pay later', 'bnpl', 'split payment', 'plan'],
  states,
  duration: 480,
  parts: { ...segs, sign: { d: dollar(0.62) } },
  transitions: {
    'one>two': { s1: { pop: 0.12, ease: 'out' } },
    'two>three': { s2: { pop: 0.12, ease: 'out' } },
    'three>four': { s3: { pop: 0.12, ease: 'out' } },
    'four>one': { s1: { span: 0.5 }, s2: { delay: 0.15, span: 0.5 }, s3: { delay: 0.3, span: 0.5 }, sign: { delay: 0.3, span: 0.7, pop: 0.12 } },
  },
}));
