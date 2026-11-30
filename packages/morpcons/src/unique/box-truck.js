/** @mc-source  Box → Truck — the packed parcel stretches into a delivery truck, wheels roll in and it drives off. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, circle, line, poly } from '../shapes.js';

// Delivery truck facing right: cargo box + lower cab with a sloped windscreen. 8 points.
const truck = [
  [2.6, 5.6, 0.15], [14.4, 5.6, 0.15], [14.4, 9, 0], [18.2, 9, 0.2], [21.4, 12.8, 0.2], [21.4, 17.4, 0.15],
  [12, 17.4, 0], [2.6, 17.4, 0.15],
];
// Parcel (isometric cube) silhouette: hexagon with two extra edge points. 8 points.
const cube = align([
  [12, 2.6, 0.2], [16.2, 4.8, 0], [20.4, 7, 0.2], [20.4, 17, 0.2], [12, 21.4, 0.2], [3.6, 17, 0.2], [3.6, 12, 0], [3.6, 7, 0.2],
], truck);

const wheels = (r) => circle(7, 18.2, r) + ' ' + circle(17.2, 18.2, r);

export default registerMorpCon(defineMorpCon({
  name: 'box-truck',
  title: 'Box to Truck',
  category: 'commerce',
  tier: 'paid',
  tags: ['box', 'package', 'parcel', 'truck', 'delivery', 'shipping', 'order', 'logistics'],
  states: ['packed', 'shipping'],
  duration: 680,
  parts: {
    wheelGap: { role: 'mask', d: wheels(2.2), fill: 1, scale: 0, origin: [12, 18.2], shipping: { scale: 1 } },
    body: { d: blob(cube), mask: 'wheelGap', shipping: { d: blob(truck) } },
    edges: { d: poly([3.6, 7], [12, 11.4], [20.4, 7]), shipping: { draw: 0, opacity: 0 } },
    spine: { d: line(12, 11.4, 12, 21.4), shipping: { draw: 0, opacity: 0 } },
    wheelA: { d: circle(7, 18.2, 1.9), scale: 0, origin: [7, 18.2], shipping: { scale: 1 } },
    wheelB: { d: circle(17.2, 18.2, 1.9), scale: 0, origin: [17.2, 18.2], shipping: { scale: 1 } },
  },
  loops: {
    shipping: (t) => ({ body: { y: Math.max(0, Math.sin(t / 110)) * -0.35 } }),
  },
  transitions: {
    'packed>shipping': {
      edges: { span: 0.3 },
      spine: { span: 0.3 },
      body: { delay: 0.15, span: 0.65, ease: 'inOut' },
      wheelGap: { delay: 0.55, span: 0.45, ease: 'outBack' },
      wheelA: { delay: 0.55, span: 0.45, ease: 'outBack' },
      wheelB: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'shipping>packed': {
      wheelA: { span: 0.3 },
      wheelB: { span: 0.3 },
      wheelGap: { span: 0.3 },
      body: { delay: 0.15, span: 0.65, ease: 'inOut' },
      edges: { delay: 0.65, span: 0.35 },
      spine: { delay: 0.7, span: 0.3 },
    },
  },
}));
