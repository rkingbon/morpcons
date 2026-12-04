/** @mc-source  Scholarship: idle ↔ awarded — the coin drops onto the mortarboard, fills in, and a sparkle pops where it was. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon, sparkle } from '../shapes.js';

const SP = [19.8, 5.5];

export default registerMorpCon(defineMorpCon({
  name: 'scholarship',
  title: 'Scholarship',
  category: 'learning',
  tier: 'paid',
  tags: ['scholarship', 'grant', 'tuition', 'funding', 'award'],
  states: ['idle', 'awarded'],
  duration: 600,
  parts: {
    board: { d: polygon([2, 12.5], [11, 8], [20, 12.5], [11, 17]), origin: [11, 14] },
    skull: { d: 'M 5.5 14.5 L 5.5 17.5 C 5.5 19 8 20.5 11 20.5 C 14 20.5 16.5 19 16.5 17.5 L 16.5 14.5', origin: [11, 14] },
    tassel: { d: line(20, 12.5, 20, 16), origin: [20, 12.5] },
    coin: { d: circle(18, 3.8, 2.3), awarded: { d: circle(12.5, 4.6, 2.3), fill: 1 } },
    spark: { d: sparkle(SP[0], SP[1], 2.4, 0.75), origin: SP, scale: 0, opacity: 0, awarded: { scale: 1, opacity: 1 } },
  },
  transitions: {
    'idle>awarded': {
      coin: { span: 0.55, ease: 'in' },
      board: { delay: 0.5, span: 0.4, pop: 0.06 },
      skull: { delay: 0.5, span: 0.4, pop: 0.06 },
      tassel: { delay: 0.5, span: 0.5, wiggle: 14 },
      spark: { delay: 0.55, span: 0.45, ease: 'outBack', pop: 0.3 },
    },
    'awarded>idle': {
      spark: { span: 0.35 },
      coin: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
