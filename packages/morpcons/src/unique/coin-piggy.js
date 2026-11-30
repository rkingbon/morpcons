/** @mc-source  Coin → Piggy bank — the coin's rim swells into a pig and a small coin drops into its slot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, circle, ellipsePts, line } from '../shapes.js';

// Piggy bank facing right: round back, ear, flat snout, two stubby legs. 18 points, clockwise.
const pig = [
  [4.2, 12.6], [5.8, 8.6], [9.6, 6.8], [13.2, 6.6], [15, 4, 0.2], [16.6, 7.4], [18.8, 9.4], [20.4, 10, 0.3],
  [20.4, 13.8, 0.3], [18.6, 15.2], [17.4, 17.2], [17.2, 20, 0.2], [14.8, 20, 0.2], [14.4, 18.4, 0.5],
  [10, 18.4, 0.5], [9.6, 20, 0.2], [7.2, 20, 0.2], [6.4, 17.2],
];
const coin = align(ellipsePts(12, 12, 8.4, 8.4, 18), pig);
// Dollar sign on the coin face.
const dollarS = blob([[14.8, 8.8], [13, 7.9], [10.9, 8], [9.6, 9.4], [10.4, 11.1], [12, 11.8], [13.7, 12.5], [14.6, 14.2], [13.4, 15.9], [11, 16], [9.2, 15.1]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'coin-piggy',
  title: 'Coin to Piggy Bank',
  category: 'commerce',
  tier: 'free',
  tags: ['coin', 'piggy bank', 'savings', 'save', 'money', 'deposit', 'budget', 'finance'],
  states: ['coin', 'saved'],
  duration: 680,
  parts: {
    body: { d: blob(coin), saved: { d: blob(pig) } },
    dollar: { d: dollarS, saved: { draw: 0, opacity: 0 } },
    bar: { d: line(12, 6.2, 12, 17.8), origin: [12, 12], saved: { draw: 0, opacity: 0, scale: 0.4 } },
    slot: { d: line(9.4, 9.6, 12.6, 9.6), draw: 0, saved: { draw: 1 } },
    tail: { d: blob([[4.3, 12.8], [2.6, 12.6], [2.2, 10.8], [3.6, 10.2]], { closed: false }), draw: 0, saved: { draw: 1 } },
    eye: { d: circle(16.4, 10.4, 0.9), fill: 1, scale: 0, origin: [16.4, 10.4], saved: { scale: 1 } },
    drop: { d: circle(11, 2.8, 2.2), opacity: 0, saved: { y: 6.6 } },
  },
  transitions: {
    'coin>saved': {
      dollar: { span: 0.3 },
      bar: { span: 0.3 },
      body: { delay: 0.12, span: 0.62, ease: 'spring' },
      tail: { delay: 0.55, span: 0.3 },
      eye: { delay: 0.5, span: 0.35, ease: 'outBack' },
      slot: { delay: 0.45, span: 0.3 },
      drop: { delay: 0.55, span: 0.45, ease: 'in', flash: 1 },
    },
    'saved>coin': {
      eye: { span: 0.25 },
      tail: { span: 0.2 },
      slot: { span: 0.25 },
      drop: { span: 0.1 },
      body: { delay: 0.15, span: 0.65, ease: 'inOut' },
      bar: { delay: 0.55, span: 0.45, ease: 'out' },
      dollar: { delay: 0.6, span: 0.4 },
    },
  },
}));
