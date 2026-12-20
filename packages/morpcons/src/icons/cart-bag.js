/** @mc-source  Cart → Bag — the cart's basket stands up into a shopping bag and its push handle bends into the bag's handle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

// Basket (cart) and bag body share 8 points: 4 corners plus a midpoint on each edge.
const basket = [[6, 7.6, 0.15], [13.3, 7.6, 0], [20.6, 7.6, 0.15], [19.7, 11.2, 0], [18.8, 14.8, 0.15], [13.4, 14.8, 0], [8, 14.8, 0.15], [7, 11.2, 0]];
const bag = [[5.6, 8.6, 0.2], [12, 8.6, 0], [18.4, 8.6, 0.2], [19.1, 14.6, 0], [19.8, 20.6, 0.2], [12, 20.6, 0], [4.2, 20.6, 0.2], [4.9, 14.6, 0]];
// Push handle (cart) → arched carry handle (bag): 5 points.
const pushHandle = [[2.4, 3.8, 0], [3.4, 3.8, 0], [4.4, 3.8, 0.2], [5.6, 8.6, 0], [7.6, 17, 0]];
const carryHandle = [[9, 11.4, 0], [9, 7.4], [12, 4.2], [15, 7.4], [15, 11.4, 0]];

export default registerMorpCon(defineMorpCon({
  name: 'cart-bag',
  title: 'Cart to Bag',
  category: 'commerce',
  tier: 'paid',
  tags: ['cart', 'bag', 'shopping', 'checkout', 'purchase', 'buy', 'order', 'store'],
  states: ['cart', 'bag'],
  duration: 640,
  parts: {
    body: { d: blob(basket), bag: { d: blob(bag) } },
    handle: { d: blob(pushHandle, { closed: false }), bag: { d: blob(carryHandle, { closed: false }) } },
    base: { d: blob([[7.6, 17, 0], [13.2, 17, 0], [18.8, 17, 0]], { closed: false }), bag: { draw: 0, opacity: 0 } },
    wheelA: { d: circle(8.6, 20, 1.1), fill: 1, origin: [8.6, 20], bag: { scale: 0 } },
    wheelB: { d: circle(17.4, 20, 1.1), fill: 1, origin: [17.4, 20], bag: { scale: 0 } },
  },
  transitions: {
    'cart>bag': {
      wheelA: { span: 0.3 },
      wheelB: { delay: 0.05, span: 0.3 },
      base: { span: 0.35 },
      body: { delay: 0.15, span: 0.7, ease: 'spring' },
      handle: { delay: 0.2, span: 0.7, ease: 'outBack', hop: 1.5 },
    },
    'bag>cart': {
      handle: { span: 0.65 },
      body: { delay: 0.05, span: 0.65 },
      base: { delay: 0.5, span: 0.35 },
      wheelA: { delay: 0.6, span: 0.4, ease: 'outBack' },
      wheelB: { delay: 0.65, span: 0.35, ease: 'outBack' },
    },
  },
}));
