/** @mc-source  Money Transfer: idle ↔ sent — the coin slides from the left card to the right one, and the arrow above turns into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'transfer',
  title: 'Money Transfer',
  category: 'money',
  tier: 'free',
  tags: ['transfer', 'send money', 'wire', 'payment', 'p2p'],
  states: ['idle', 'sent'],
  revert: { sent: 1800 },
  duration: 640,
  parts: {
    cardL: { d: rect(2, 12.5, 8.5, 8.5, 2) },
    stripeL: { d: line(2, 15.5, 10.5, 15.5) },
    stripeR: { d: line(13.5, 15.5, 22, 15.5), origin: [17.75, 16.75] },
    cardR: { d: rect(13.5, 12.5, 8.5, 8.5, 2), origin: [17.75, 16.75] },
    coin: { d: circle(6.25, 18, 1.1), fill: 1, sent: { d: circle(17.75, 18, 1.1) } },
    arrow: { d: 'M 6.25 9 C 6.25 4.5 17.75 4.5 17.75 9', draw: 1, sent: { draw: 0 } },
    head: { d: poly([15.5, 7], [17.75, 9.25], [20, 7]), sent: { draw: 0 } },
    check: { d: poly([9, 6], [11, 8], [15, 4]), draw: 0, sent: { draw: 1 } },
  },
  transitions: {
    'idle>sent': {
      head: { span: 0.25 }, arrow: { span: 0.45 },
      coin: { delay: 0.05, span: 0.6, ease: 'inOut' },
      cardR: { delay: 0.55, span: 0.35, pop: 0.06 }, stripeR: { delay: 0.55, span: 0.35, pop: 0.06 },
      check: { delay: 0.55, span: 0.45, ease: 'out', pop: 0.2 },
    },
    'sent>idle': { check: { span: 0.35 }, coin: { delay: 0.1, span: 0.6 }, arrow: { delay: 0.4, span: 0.45 }, head: { delay: 0.75, span: 0.25 } },
  },
}));
