/** @mc-source  Bubble Wrap: idle → popped — the bubbles on the sheet pop flat one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const ell = (cx, cy, rx, ry) => `M ${f(cx - rx)} ${f(cy)} A ${f(rx)} ${f(ry)} 0 0 1 ${f(cx + rx)} ${f(cy)} A ${f(rx)} ${f(ry)} 0 0 1 ${f(cx - rx)} ${f(cy)}`;
const B = [[8.5, 8.5], [15.5, 8.5], [8.5, 15.5], [15.5, 15.5]];

export default registerMorpCon(defineMorpCon({
  name: 'bubble-wrap',
  title: 'Bubble Wrap',
  category: 'shipping',
  tier: 'paid',
  tags: ['bubble wrap', 'packing', 'padding', 'protect', 'fragile'],
  states: ['idle', 'popped'],
  duration: 700,
  parts: {
    sheet: { d: rect(3, 3, 18, 18, 2) },
    ...Object.fromEntries(B.map(([x, y], i) => [`b${i}`, { d: ell(x, y, 2, 2), origin: [x, y], popped: { d: ell(x, y + 1, 2.3, 0.3) } }])),
  },
  transitions: {
    'idle>popped': Object.fromEntries(B.map((_, i) => [`b${i}`, { delay: [0, 0.2, 0.4, 0.6][i], span: 0.3, ease: 'in', pop: 0.25 }])),
    'popped>idle': Object.fromEntries(B.map((_, i) => [`b${i}`, { delay: i * 0.08, span: 0.6, ease: 'outBack' }])),
  },
}));
