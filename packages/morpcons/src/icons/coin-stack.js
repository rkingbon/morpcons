/** @mc-source  Coin → Stack — the coin tips flat onto the top of a stack and more coins pile in underneath. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts, line } from '../shapes.js';

const face = ellipsePts(12, 12, 8.4, 8.4, 12);
const top = ellipsePts(12, 5.6, 7.6, 2.8, 12);
// One coin's edge below the stack top: down the left side, round the front, up the right side.
const layer = (y) => blob([[4.4, y - 4.2, 0], [4.4, y - 1.2], [7, y + 1.9], [12, y + 2.8], [17, y + 1.9], [19.6, y - 1.2], [19.6, y - 4.2, 0]], { closed: false });
const dollarS = blob([[14.8, 8.8], [13, 7.9], [10.9, 8], [9.6, 9.4], [10.4, 11.1], [12, 11.8], [13.7, 12.5], [14.6, 14.2], [13.4, 15.9], [11, 16], [9.2, 15.1]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'coin-stack',
  title: 'Coin to Stack',
  category: 'commerce',
  tier: 'paid',
  tags: ['coin', 'coins', 'stack', 'money', 'savings', 'wealth', 'earnings', 'finance', 'balance'],
  states: ['coin', 'stack'],
  duration: 680,
  parts: {
    face: { d: blob(face), stack: { d: blob(top) } },
    dollar: { d: dollarS, stack: { draw: 0, opacity: 0 } },
    bar: { d: line(12, 6.2, 12, 17.8), origin: [12, 12], stack: { draw: 0, opacity: 0, scale: 0.4 } },
    l1: { d: layer(9.8), opacity: 0, y: -5, stack: { opacity: 1, y: 0 } },
    l2: { d: layer(14), opacity: 0, y: -5, stack: { opacity: 1, y: 0 } },
    l3: { d: layer(18.2), opacity: 0, y: -5, stack: { opacity: 1, y: 0 } },
  },
  transitions: {
    'coin>stack': {
      dollar: { span: 0.25 },
      bar: { span: 0.25 },
      face: { delay: 0.1, span: 0.55, ease: 'out' },
      l1: { delay: 0.4, span: 0.35, ease: 'out' },
      l2: { delay: 0.5, span: 0.35, ease: 'out' },
      l3: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'stack>coin': {
      l3: { span: 0.3 },
      l2: { delay: 0.08, span: 0.3 },
      l1: { delay: 0.16, span: 0.3 },
      face: { delay: 0.25, span: 0.6, ease: 'outBack' },
      bar: { delay: 0.6, span: 0.4, ease: 'out' },
      dollar: { delay: 0.65, span: 0.35 },
    },
  },
}));
