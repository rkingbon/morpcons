/** @mc-source  Circuit Breaker: off ↔ on — the toggle lever flips up in its slot and the status dot lights. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'circuit-breaker',
  title: 'Circuit Breaker',
  category: 'workshop',
  tier: 'paid',
  tags: ['breaker', 'switch', 'electric', 'panel'],
  states: ['off', 'on'],
  duration: 420,
  parts: {
    body: { d: rect(5, 3, 14, 18, 2) },
    slot: { d: rect(8.5, 6, 7, 10, 1.5) },
    lever: { d: rect(10.5, 12, 3, 2.5, 0.8), fill: 1, on: { y: -4 } },
    led: { d: circle(12, 18.3, 0.6), origin: [12, 18.3], fill: 0, opacity: 0.5, on: { fill: 1, opacity: 1 } },
  },
  transitions: {
    'off>on': { lever: { span: 0.55, ease: 'outBack' }, led: { delay: 0.45, span: 0.4, pop: 0.6 } },
    'on>off': { led: { span: 0.3 }, lever: { delay: 0.1, span: 0.6, ease: 'outBack' } },
  },
}));
