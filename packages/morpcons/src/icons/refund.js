/** @mc-source  Refund: idle ↔ refunded — the U-turn arrow sweeps the coin back round and its face turns into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, circle, poly } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const dollar = (k) => {
  const p = (x, y) => `${f(12 + (x - 12) * k)} ${f(12 + (y - 12) * k)}`;
  return `M ${p(15, 9.2)} C ${p(14.5, 8.2)} ${p(13.4, 7.6)} ${p(12, 7.6)} C ${p(10.3, 7.6)} ${p(9.1, 8.5)} ${p(9.1, 9.9)} C ${p(9.1, 12.7)} ${p(14.9, 11.3)} ${p(14.9, 14.1)} C ${p(14.9, 15.5)} ${p(13.7, 16.4)} ${p(12, 16.4)} C ${p(10.6, 16.4)} ${p(9.5, 15.8)} ${p(9, 14.8)} M ${p(12, 5.8)} L ${p(12, 18.2)}`;
};

export default registerMorpCon(defineMorpCon({
  name: 'refund',
  title: 'Refund',
  category: 'money',
  tier: 'free',
  tags: ['refund', 'return money', 'reimburse', 'chargeback', 'credit'],
  states: ['idle', 'refunded'],
  revert: { refunded: 1800 },
  duration: 620,
  parts: {
    // A circling arrow round the coin; it turns one full lap as the money comes back.
    loop: { d: arc(12, 12, 9, -150, 150), origin: [12, 12], refunded: { rotate: 360 } },
    head: { d: arcHead(12, 12, 9, -150, 3), origin: [12, 12], refunded: { rotate: 360 } },
    coin: { d: circle(12, 12, 5) },
    sign: { d: dollar(0.55), draw: 1, refunded: { draw: 0 } },
    check: { d: poly([9.8, 12.2], [11.4, 13.8], [14.4, 10.6]), draw: 0, refunded: { draw: 1 } },
  },
  transitions: {
    'idle>refunded': { loop: { span: 0.8, ease: 'inOut' }, head: { span: 0.8, ease: 'inOut' }, sign: { span: 0.35 }, check: { delay: 0.5, span: 0.5, ease: 'out', pop: 0.2 }, coin: { delay: 0.5, span: 0.5, pop: 0.08 } },
    'refunded>idle': { check: { span: 0.35 }, sign: { delay: 0.3, span: 0.6 }, loop: { span: 0.01 }, head: { span: 0.01 } },
  },
}));
