/** @mc-source  Card: idle → processing → paid — a shimmer scans the card, then a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'card',
  title: 'Card Payment',
  category: 'commerce',
  tier: 'paid',
  tags: ['credit card', 'card', 'payment', 'pay', 'checkout', 'processing', 'paid', 'debit'],
  states: ['idle', 'processing', 'paid'],
  revert: { paid: 1700 },
  duration: 480,
  parts: {
    body: { d: rect(2.5, 5, 19, 14, 2.5), origin: [12, 12] },
    stripe: { d: line(2.5, 9.5, 21.5, 9.5) },
    number: { d: line(6.5, 15, 10.5, 15), processing: { d: line(6.5, 15, 8.5, 15) }, paid: { draw: 0 } },
    track: { d: line(6.5, 15, 17.5, 15), opacity: 0, processing: { opacity: 0.3 } },
    check: { d: poly([8.8, 14.4], [11, 16.6], [15.4, 12.2]), draw: 0, paid: { draw: 1 } },
  },
  loops: {
    processing: (t) => ({ number: { x: 9 * (0.5 - 0.5 * Math.cos((t / 900) * Math.PI * 2)) } }),
  },
  transitions: {
    'processing>paid': { track: { span: 0.3 }, number: { span: 0.35 }, check: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.15 }, body: { pop: 0.04, delay: 0.3, span: 0.7 } },
    'paid>idle': { check: { span: 0.4 }, number: { delay: 0.35, span: 0.65 } },
  },
}));
