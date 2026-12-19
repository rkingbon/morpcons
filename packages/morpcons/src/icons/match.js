/** @mc-source  Match: idle ↔ matched — two small hearts slide together and merge into one full heart with a sparkle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { sparkle } from '../shapes.js';

const heart = (cx, cy, s) => {
  const P = (x, y) => `${Math.round((cx + (x - 12) * s) * 100) / 100} ${Math.round((cy + (y - 11.8) * s) * 100) / 100}`;
  return `M ${P(12, 20)} C ${P(12, 20)} ${P(3, 14.6)} ${P(3, 8.6)} C ${P(3, 5.6)} ${P(5.4, 3.6)} ${P(8, 3.6)} C ${P(9.8, 3.6)} ${P(11.2, 4.6)} ${P(12, 6)} C ${P(12.8, 4.6)} ${P(14.2, 3.6)} ${P(16, 3.6)} C ${P(18.6, 3.6)} ${P(21, 5.6)} ${P(21, 8.6)} C ${P(21, 14.6)} ${P(12, 20)} ${P(12, 20)} Z`;
};
const BIG = heart(11.2, 13.4, 0.68);
const SP = [19.2, 5.2];

export default registerMorpCon(defineMorpCon({
  name: 'match',
  title: 'Match',
  category: 'community',
  tier: 'paid',
  tags: ['match', 'dating', 'connection', 'pair', 'love', 'compatible'],
  states: ['idle', 'matched'],
  duration: 680,
  parts: {
    a: { d: heart(6.8, 13.5, 0.45), origin: [6.8, 13.5], rotate: -14, matched: { d: BIG, rotate: 0 } },
    b: { d: heart(17.2, 13.5, 0.45), origin: [17.2, 13.5], rotate: 14, matched: { d: BIG, rotate: 0, fill: 1 } },
    spark: { d: sparkle(SP[0], SP[1], 2.4, 0.75), origin: SP, opacity: 0, scale: 0.2, matched: { opacity: 1, scale: 1 } },
  },
  timing: {
    a: { span: 0.7, ease: 'inOut' },
    b: { span: 0.7, ease: 'inOut' },
    spark: { delay: 0.6, span: 0.4, ease: 'outBack' },
  },
  transitions: {
    'idle>matched': { a: { span: 0.7, ease: 'inOut', pop: 0.08 }, b: { span: 0.7, ease: 'inOut', pop: 0.08 } },
    'matched>idle': { spark: { delay: 0, span: 0.3, ease: 'inOut' } },
  },
}));
