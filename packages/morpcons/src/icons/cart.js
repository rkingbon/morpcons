/** @mc-source  Cart: empty → added — a check drops into the basket and the cart hops. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const basket = 'M 2.5 3 L 4.6 3 L 7.1 14.3 A 1.5 1.5 0 0 0 8.6 15.5 L 17.4 15.5 A 1.5 1.5 0 0 0 18.8 14.4 L 20.8 7 L 5.6 7';

export default registerMorpCon(defineMorpCon({
  name: 'cart',
  title: 'Add to Cart',
  category: 'commerce',
  tier: 'free',
  tags: ['cart', 'shopping', 'basket', 'add to cart', 'checkout', 'store', 'added', 'buy'],
  states: ['empty', 'added'],
  revert: { added: 1800 },
  duration: 560,
  parts: {
    basket: { d: basket, origin: [12, 20] },
    wheelL: { d: circle(9, 20, 0.9), fill: 1 },
    wheelR: { d: circle(17, 20, 0.9), fill: 1 },
    check: { d: poly([10, 10.8], [12, 12.8], [16, 8.8]), draw: 0, y: -7, opacity: 0, added: { draw: 1, y: 0, opacity: 1 } },
  },
  transitions: {
    'empty>added': {
      check: { span: 0.55, ease: 'out' },
      basket: { delay: 0.45, span: 0.55, hop: 1.6 },
      wheelL: { delay: 0.45, span: 0.55, hop: 1 },
      wheelR: { delay: 0.45, span: 0.55, hop: 1 },
    },
    'added>empty': { check: { span: 0.5, ease: 'in' } },
  },
}));
