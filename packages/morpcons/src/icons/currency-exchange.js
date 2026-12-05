/** @mc-source  Currency Exchange: a ↔ b — the two coins orbit to each other's corner while their signs stay upright, and the arrows turn with them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Sign paths drawn around (cx, cy) at scale k; k = -k flips them in place (180° about their centre).
const map = (cx, cy, k) => (x, y) => `${f(cx + (x - 12) * k)} ${f(cy + (y - 12) * k)}`;
const dollar = (cx, cy, k) => {
  const p = map(cx, cy, k);
  return `M ${p(14.6, 9.6)} C ${p(14.1, 8.7)} ${p(13.2, 8.2)} ${p(12, 8.2)} C ${p(10.6, 8.2)} ${p(9.5, 9)} ${p(9.5, 10.1)} C ${p(9.5, 12.6)} ${p(14.5, 11.4)} ${p(14.5, 13.9)} C ${p(14.5, 15)} ${p(13.4, 15.8)} ${p(12, 15.8)} C ${p(10.8, 15.8)} ${p(9.9, 15.3)} ${p(9.4, 14.4)} M ${p(12, 6.6)} L ${p(12, 17.4)}`;
};
const euro = (cx, cy, k) => {
  const p = map(cx, cy, k);
  return `M ${p(16, 8.8)} C ${p(15.1, 7.8)} ${p(14, 7.4)} ${p(12.8, 7.4)} C ${p(10.2, 7.4)} ${p(8.4, 9.4)} ${p(8.4, 12)} C ${p(8.4, 14.6)} ${p(10.2, 16.6)} ${p(12.8, 16.6)} C ${p(14, 16.6)} ${p(15.1, 16.2)} ${p(16, 15.2)} M ${p(6.6, 12)} L ${p(12.6, 12)}`;
};
const K = 0.5;
const A = [7, 7];
const Bc = [17, 17];
const swing = { rotate: 180 };

export default registerMorpCon(defineMorpCon({
  name: 'currency-exchange',
  title: 'Currency Exchange',
  category: 'money',
  tier: 'paid',
  tags: ['exchange', 'forex', 'convert', 'fx', 'rate'],
  states: ['a', 'b'],
  duration: 650,
  parts: {
    coinA: { d: circle(...A, 4.5), b: swing },
    signA: { d: dollar(...A, K), b: { d: dollar(...A, -K), ...swing } },
    coinB: { d: circle(...Bc, 4.5), b: swing },
    signB: { d: euro(...Bc, K), b: { d: euro(...Bc, -K), ...swing } },
    arcT: { d: 'M 14 4 A 6 6 0 0 1 20 10', b: swing },
    headT: { d: poly([17.8, 8.6], [20, 10.8], [22, 8.4]), b: swing },
    arcB: { d: 'M 10 20 A 6 6 0 0 1 4 14', b: swing },
    headB: { d: poly([6.2, 15.4], [4, 13.2], [2, 15.6]), b: swing },
  },
  timing: Object.fromEntries(['coinA', 'signA', 'coinB', 'signB', 'arcT', 'headT', 'arcB', 'headB'].map((k) => [k, { ease: 'inOut' }])),
}));
