/** @mc-source  Coin Flip: heads ↔ tails — the coin hops and turns edge-on, the H becomes a T on the other face, and it lands flat. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// Ellipse as two half arcs; rx going from +9 to −9 passes edge-on, a real flip.
const f = (n) => Math.round(n * 1000) / 1000;
const ell = (cx, cy, rx, ry) => `M ${f(cx - rx)} ${cy} A ${f(Math.abs(rx))} ${ry} 0 0 1 ${f(cx + rx)} ${cy} A ${f(Math.abs(rx))} ${ry} 0 0 1 ${f(cx - rx)} ${cy}`;

export default registerMorpCon(defineMorpCon({
  name: 'coin-flip',
  title: 'Coin Flip',
  category: 'games',
  tier: 'paid',
  tags: ['coin', 'flip', 'toss', 'chance', 'decide'],
  states: ['heads', 'tails'],
  duration: 680,
  parts: {
    rim: { d: ell(12, 12, 9, 9), tails: { d: ell(12, 12, -9, 9) } },
    a: { d: line(9, 8, 9, 16), tails: { d: line(8.5, 8, 15.5, 8) } },
    b: { d: line(15, 8, 15, 16), tails: { d: line(12, 8, 12, 16) } },
    c: { d: line(9, 12, 15, 12), tails: { d: line(12, 12, 12, 12), opacity: 0 } },
  },
  transitions: {
    'heads>tails': {
      rim: { span: 0.9, ease: 'inOut', hop: 2 },
      a: { span: 0.9, ease: (p) => (p < 0.4 ? 0 : p > 0.6 ? 1 : (p - 0.4) / 0.2), hop: 2, pop: -1 }, b: { span: 0.9, ease: (p) => (p < 0.4 ? 0 : p > 0.6 ? 1 : (p - 0.4) / 0.2), hop: 2, pop: -1 }, c: { span: 0.5, hop: 2, pop: -1 },
    },
    'tails>heads': {
      rim: { span: 0.9, ease: 'inOut', hop: 2 },
      a: { span: 0.9, ease: (p) => (p < 0.4 ? 0 : p > 0.6 ? 1 : (p - 0.4) / 0.2), hop: 2, pop: -1 }, b: { span: 0.9, ease: (p) => (p < 0.4 ? 0 : p > 0.6 ? 1 : (p - 0.4) / 0.2), hop: 2, pop: -1 }, c: { delay: 0.4, span: 0.5, hop: 2 },
    },
  },
}));
