/** @mc-source  Aurora: still ↔ shimmering — the three wavy curtain bands over the mountains swell and ripple up and down in turn. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// a ribbon from x0 to x1 at height y with two humps of amplitude a (sign flips the phase)
const band = (x0, x1, y, a) => {
  const w = (x1 - x0) / 2, m = x0 + w, k = w * 0.36;
  return `M ${f(x0)} ${f(y)} C ${f(x0 + k)} ${f(y - a)} ${f(m - k)} ${f(y - a)} ${f(m)} ${f(y)} C ${f(m + k)} ${f(y + a)} ${f(x1 - k)} ${f(y + a)} ${f(x1)} ${f(y)}`;
};
const bands = ['b1', 'b2', 'b3'];

export default registerMorpCon(defineMorpCon({
  name: 'aurora',
  title: 'Aurora',
  category: 'sky',
  tier: 'paid',
  tags: ['aurora', 'northern', 'lights', 'borealis', 'sky'],
  states: ['still', 'shimmering'],
  duration: 650,
  parts: {
    b1: { d: band(3, 21, 4.5, 0.6), shimmering: { d: band(3, 21, 4.5, 1.5) } },
    b2: { d: band(4.5, 19.5, 8.5, 0.6), shimmering: { d: band(4.5, 19.5, 8.5, 1.5) } },
    b3: { d: band(6, 18, 12.5, 0.6), shimmering: { d: band(6, 18, 12.5, 1.5) } },
    hills: { d: poly([2, 21.5], [7.5, 17], [11, 20], [15, 16.5], [22, 21.5]) },
  },
  timing: { b1: { span: 0.75, ease: 'outBack' }, b2: { delay: 0.12, span: 0.75, ease: 'outBack' }, b3: { delay: 0.24, span: 0.76, ease: 'outBack' } },
  loops: {
    shimmering: (t) => Object.fromEntries(bands.map((k, i) => [k, { y: 0.6 * Math.sin(t / 380 - i * 1.3), opacity: 0.75 + 0.25 * Math.cos(t / 300 - i * 1.3) }])),
  },
}));
