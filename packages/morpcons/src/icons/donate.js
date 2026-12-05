/** @mc-source  Donate: idle ↔ donated — the heart lifts off the open palm, floats up and fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const hand = 'M 2.5 14 L 5.5 14 C 6.6 14 7.5 14.4 8.3 15 L 9.6 16 L 13 16 A 1.5 1.5 0 0 1 13 19 L 9.5 19';
const palm = 'M 2.5 21 L 13.5 21 C 14.6 21 15.4 20.7 16.1 20 L 20.6 15.6 A 1.6 1.6 0 0 0 18.3 13.4 L 15 16.6';
const f = (n) => Math.round(n * 1000) / 1000;
// heart.js outline scaled by k around (cx, cy)
const heart = (cx, cy, k) => {
  const src = 'M 12 20 C 12 20 3 14.6 3 8.6 C 3 5.6 5.4 3.6 8 3.6 C 9.8 3.6 11.2 4.6 12 6 C 12.8 4.6 14.2 3.6 16 3.6 C 18.6 3.6 21 5.6 21 8.6 C 21 14.6 12 20 12 20 Z';
  let i = 0;
  return src.replace(/-?\d+(\.\d+)?/g, (m) => f((i++ % 2 === 0 ? cx + (parseFloat(m) - 12) * k : cy + (parseFloat(m) - 11.8) * k)));
};

export default registerMorpCon(defineMorpCon({
  name: 'donate',
  title: 'Donate',
  category: 'money',
  tier: 'paid',
  tags: ['donate', 'charity', 'give', 'contribution', 'support'],
  states: ['idle', 'donated'],
  revert: { donated: 1800 },
  duration: 640,
  parts: {
    hand: { d: hand },
    palm: { d: palm },
    heart: { d: heart(12.5, 9.5, 0.42), origin: [12.5, 9.5], donated: { d: heart(14.5, 5.5, 0.48), fill: 1 } },
  },
  transitions: {
    'idle>donated': { heart: { span: 0.85, ease: 'out', pop: 0.15 }, hand: { span: 0.35, hop: 0.8 }, palm: { span: 0.35, hop: 0.8 } },
    'donated>idle': { heart: { span: 0.7, ease: 'inOut' } },
  },
}));
