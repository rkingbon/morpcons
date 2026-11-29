/** @mc-source  Tag: idle ↔ applied — the tag swings on its hole and a check appears. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const tag =
  'M 3 4.5 A 1.5 1.5 0 0 1 4.5 3 L 11.4 3 A 1.5 1.5 0 0 1 12.5 3.4 L 20.6 11.5 A 1.5 1.5 0 0 1 20.6 13.6 ' +
  'L 13.6 20.6 A 1.5 1.5 0 0 1 11.5 20.6 L 3.4 12.5 A 1.5 1.5 0 0 1 3 11.4 Z';

export default registerMorpCon(defineMorpCon({
  name: 'tag',
  title: 'Price Tag',
  category: 'commerce',
  tier: 'paid',
  tags: ['tag', 'price', 'discount', 'coupon', 'sale', 'label', 'promo', 'applied'],
  states: ['idle', 'applied'],
  duration: 600,
  parts: {
    tag: { d: tag, origin: [7.5, 7.5] },
    hole: { d: circle(7.5, 7.5, 1), origin: [7.5, 7.5], fill: 1 },
    check: { d: poly([10, 13.2], [12, 15.2], [16, 11.2]), origin: [7.5, 7.5], draw: 0, applied: { draw: 1 } },
  },
  transitions: {
    'idle>applied': { tag: { wiggle: 14 }, check: { wiggle: 14, delay: 0.25, span: 0.75, ease: 'out' } },
    'applied>idle': { check: { span: 0.45 } },
  },
}));
