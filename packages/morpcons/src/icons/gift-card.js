/** @mc-source  Gift Card: idle ↔ redeemed — the bow on the card unties into loose tails and a check slides in beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const BOW = 'M 8 10 C 4 6 3 10.5 8 10 M 8 10 C 13 10.5 12 6 8 10';
const TAILS = 'M 8 10 C 7.3 11.5 6.3 13 5 14.5 M 8 10 C 8.7 11.5 9.7 13 11 14.5';

export default registerMorpCon(defineMorpCon({
  name: 'gift-card',
  title: 'Gift Card',
  category: 'retail',
  tier: 'free',
  tags: ['gift card', 'voucher', 'store credit', 'redeem', 'present'],
  states: ['idle', 'redeemed'],
  duration: 700,
  parts: {
    card: { d: rect(2, 5, 20, 14, 2) },
    ribbon: { d: line(8, 5, 8, 19) },
    band: { d: line(2, 10, 22, 10), redeemed: { opacity: 0, draw: 0 } },
    bow: { d: BOW, origin: [8, 10], redeemed: { d: TAILS, opacity: 0 } },
    check: { d: poly([12.5, 14], [14.5, 16], [18.5, 12]), opacity: 0, x: 4, draw: 0, redeemed: { opacity: 1, x: 0, draw: 1 } },
  },
  timing: { bow: { span: 0.55, ease: 'outBack' }, band: { span: 0.4 }, check: { delay: 0.4, span: 0.6, ease: 'out' } },
  transitions: { 'redeemed>idle': { check: { delay: 0, span: 0.4 }, bow: { delay: 0.3, span: 0.7 }, band: { delay: 0.4, span: 0.5 } } },
}));
