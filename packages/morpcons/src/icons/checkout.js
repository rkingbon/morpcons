/** @mc-source  Checkout: idle → processing → done — a card slides into the cart, a ring spins beside it, then closes around a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, poly, rect } from '../shapes.js';

const basket = 'M 2 4 L 4 4 L 6.2 14.3 A 1.5 1.5 0 0 0 7.7 15.5 L 15.2 15.5 A 1.5 1.5 0 0 0 16.6 14.4 L 18.4 8 L 5.1 8';
const B = [18, 6.2];
const ring = (a1) => arc(B[0], B[1], 3.6, -90, a1);
const show = { opacity: 0, processing: { opacity: 1 }, done: { opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'checkout',
  title: 'Checkout',
  category: 'retail',
  tier: 'free',
  tags: ['checkout', 'pay', 'purchase', 'order', 'complete'],
  states: ['idle', 'processing', 'done'],
  duration: 600,
  parts: {
    m: { role: 'mask', d: circle(B[0], B[1], 3.6), fill: 1, maskWidth: 1.6, origin: B, scale: 0.3, ...show, processing: { opacity: 1, scale: 1 }, done: { opacity: 1, scale: 1 } },
    basket: { d: basket, mask: 'm' },
    wheelL: { d: circle(8.5, 19.5, 0.9), fill: 1 },
    wheelR: { d: circle(15, 19.5, 0.9), fill: 1 },
    card: { d: rect(7.5, 1.5, 7, 4.5, 1), rotate: -8, origin: [11, 3.75], processing: { y: 7, rotate: 0, opacity: 0 }, done: { y: 7, rotate: 0, opacity: 0 } },
    ring: { d: ring(180), origin: B, ...show, done: { d: ring(270), opacity: 1 } },
    check: { d: poly([16.4, 6.3], [17.6, 7.5], [19.8, 5.1]), draw: 0, done: { draw: 1 } },
  },
  loops: {
    processing: (t) => ({ ring: { rotate: (t / 700) * 360 } }),
  },
  timing: {
    card: { span: 0.7, ease: 'in' },
    m: { delay: 0.45, span: 0.55, ease: 'outBack' },
    ring: { delay: 0.45, span: 0.55, ease: 'out' },
  },
  transitions: {
    'processing>done': { ring: { delay: 0, span: 0.5, ease: 'out' }, check: { delay: 0.4, span: 0.6, ease: 'out' } },
    'done>idle': {
      check: { span: 0.35 }, ring: { delay: 0.2, span: 0.4 }, m: { delay: 0.2, span: 0.4, ease: 'in' },
      card: { delay: 0.35, span: 0.65, ease: 'out' },
    },
  },
}));
