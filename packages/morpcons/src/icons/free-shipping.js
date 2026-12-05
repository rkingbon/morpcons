/** @mc-source  Free Shipping: idle ↔ applied — a strike cuts through the price tag on the truck's cargo box: the price is gone. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const cargo = 'M 14 16.5 L 14 6 A 1.5 1.5 0 0 0 12.5 4.5 L 3.5 4.5 A 1.5 1.5 0 0 0 2 6 L 2 15 A 1.5 1.5 0 0 0 3.5 16.5 L 4.5 16.5';
const cab = 'M 19.5 16.5 L 20.5 16.5 A 1.5 1.5 0 0 0 22 15 L 22 12 L 19 8 L 14 8';
const strike = line(4.5, 14, 11.5, 7);

export default registerMorpCon(defineMorpCon({
  name: 'free-shipping',
  title: 'Free Shipping',
  category: 'shipping',
  tier: 'free',
  tags: ['free shipping', 'free delivery', 'offer', 'no cost', 'promo'],
  states: ['idle', 'applied'],
  duration: 520,
  parts: {
    gap: { role: 'mask', d: strike, maskWidth: 2.4, draw: 0, applied: { draw: 1 } },
    cargo: { d: cargo },
    cab: { d: cab },
    chassis: { d: line(9.5, 16.5, 14.5, 16.5) },
    wheelB: { d: circle(7, 16.5, 2) },
    wheelF: { d: circle(17, 16.5, 2) },
    tag: { d: polygon([5, 8], [8.5, 8], [10.5, 10.5], [8.5, 13], [5, 13]), mask: 'gap' },
    strike: { d: strike, draw: 0, applied: { draw: 1 } },
  },
  transitions: {
    'idle>applied': { gap: { span: 0.6, ease: 'out' }, strike: { span: 0.6, ease: 'out' }, cargo: { delay: 0.55, span: 0.45, pop: 0.06 } },
    'applied>idle': { gap: { span: 0.5 }, strike: { span: 0.5 } },
  },
}));
