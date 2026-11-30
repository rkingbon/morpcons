/** @mc-source  Truck: idle → delivering → delivered — the road rolls by, then a check lands in the cargo box. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const cargo = 'M 14 16.5 L 14 5.5 A 1.5 1.5 0 0 0 12.5 4 L 3.5 4 A 1.5 1.5 0 0 0 2 5.5 L 2 15 A 1.5 1.5 0 0 0 3.5 16.5 L 4.5 16.5';
const cab = 'M 19.5 16.5 L 20.5 16.5 A 1.5 1.5 0 0 0 22 15 L 22 12 L 19 8 L 14 8';

const truck = { origin: [12, 16.5] };
const bob = (t, k = 1) => ({ y: -0.35 * k * Math.abs(Math.sin(t / 110)) });
const dash = (t, phase, x0) => {
  const p = ((t / 520) + phase) % 1;
  return { x: x0 - 9 * p, opacity: Math.sin(p * Math.PI) };
};

export default registerMorpCon(defineMorpCon({
  name: 'truck',
  title: 'Delivery',
  category: 'shipping',
  tier: 'paid',
  tags: ['truck', 'delivery', 'shipping', 'van', 'transport', 'delivering', 'delivered', 'logistics'],
  states: ['idle', 'delivering', 'delivered'],
  revert: { delivered: 1800 },
  duration: 500,
  parts: {
    cargo: { d: cargo, ...truck },
    cab: { d: cab, ...truck },
    chassis: { d: line(9.5, 16.5, 14.5, 16.5), ...truck },
    wheelB: { d: circle(7, 16.5, 2), ...truck },
    wheelF: { d: circle(17, 16.5, 2), ...truck },
    road1: { d: line(13, 21, 16, 21), opacity: 0, delivering: { opacity: 1 } },
    road2: { d: line(8.5, 21, 11.5, 21), opacity: 0, delivering: { opacity: 1 } },
    check: { d: poly([5.2, 10.2], [7.3, 12.3], [10.8, 8.2]), draw: 0, delivered: { draw: 1 } },
  },
  loops: {
    delivering: (t) => ({
      cargo: bob(t), cab: bob(t), chassis: bob(t), wheelB: bob(t, 0.3), wheelF: bob(t, 0.3),
      road1: dash(t, 0, 0), road2: dash(t, 0.5, 4.5),
    }),
  },
  transitions: {
    'delivering>delivered': {
      road1: { span: 0.3 }, road2: { span: 0.3 },
      check: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.15 },
      cargo: { delay: 0.3, span: 0.6, hop: 1.2 }, cab: { delay: 0.3, span: 0.6, hop: 1.2 }, chassis: { delay: 0.3, span: 0.6, hop: 1.2 },
    },
    'delivered>idle': { check: { span: 0.4 } },
  },
}));
