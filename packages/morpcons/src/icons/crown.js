/** @mc-source  Crown → Premium — the points spring up, the crown fills and a sparkle gem shines through. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, sparkle } from '../shapes.js';

const crown = (tip, side) => polygon([12, tip], [15.5, 10.5], [21, side], [19, 17], [5, 17], [3, side], [8.5, 10.5]);

export default registerMorpCon(defineMorpCon({
  name: 'crown',
  title: 'Crown',
  category: 'social',
  tier: 'paid',
  tags: ['crown', 'premium', 'king', 'vip', 'pro', 'royal', 'winner', 'upgrade'],
  states: ['idle', 'premium'],
  duration: 560,
  parts: {
    gem: { role: 'mask', d: sparkle(12, 12.6, 2.8, 0.9), origin: [12, 12.6], fill: 1, maskWidth: 0.4, scale: 0, rotate: -45, premium: { scale: 1, rotate: 0 } },
    crown: { d: crown(5, 7), origin: [12, 17], mask: 'gem', premium: { d: crown(3.5, 5.5), fill: 1 } },
    base: { d: line(5, 20.5, 19, 20.5), premium: { d: line(5, 20.5, 19, 20.5) } },
  },
  transitions: {
    'idle>premium': { crown: { ease: 'outBack', pop: 0.1 }, gem: { delay: 0.35, span: 0.65, ease: 'outBack' } },
    'premium>idle': { gem: { span: 0.4 }, crown: { delay: 0.1, span: 0.9 } },
  },
}));
