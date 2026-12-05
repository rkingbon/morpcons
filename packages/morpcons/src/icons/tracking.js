/** @mc-source  Tracking: idle → in-transit → delivered — the box hops along the dotted route, then slips into the pin, which fills on arrival. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const pin = 'M 17 13.5 C 17 13.5 13 10 13 7 A 4 4 0 0 1 21 7 C 21 10 17 13.5 17 13.5 Z';
const dot = (x, y) => circle(x, y, 1);

export default registerMorpCon(defineMorpCon({
  name: 'tracking',
  title: 'Tracking',
  category: 'shipping',
  tier: 'free',
  tags: ['tracking', 'track order', 'shipment', 'where is my order', 'status'],
  states: ['idle', 'in-transit', 'delivered'],
  revert: { delivered: 1800 },
  duration: 520,
  parts: {
    pin: { d: pin, origin: [17, 13.5], delivered: { fill: 1 } },
    eye: { d: circle(17, 7, 1.2), 'in-transit': { opacity: 1 }, delivered: { opacity: 0 } },
    d1: { d: dot(10.5, 19), fill: 1, 'in-transit': { opacity: 0 }, delivered: { opacity: 1 } },
    d2: { d: dot(14.5, 19), fill: 1 },
    d3: { d: dot(17, 16.5), fill: 1 },
    box: {
      d: rect(3, 17, 4, 4, 0.8),
      'in-transit': { d: rect(8.5, 17, 4, 4, 0.8) },
      delivered: { d: rect(15, 9.5, 4, 4, 0.8), opacity: 0, scale: 0.4 },
      origin: [17, 11.5],
    },
  },
  loops: {
    'in-transit': (t) => ({ box: { y: -0.8 * Math.abs(Math.sin(t / 260)) } }),
  },
  transitions: {
    'idle>in-transit': { d1: { span: 0.4 }, box: { delay: 0.1, span: 0.9, ease: 'outBack' } },
    'in-transit>delivered': {
      box: { span: 0.6, ease: 'in' }, d1: { delay: 0.3, span: 0.5 },
      eye: { delay: 0.45, span: 0.3 },
      pin: { delay: 0.5, span: 0.5, ease: 'out', pop: 0.18 },
    },
    'delivered>idle': { pin: { span: 0.5 }, eye: { delay: 0.3, span: 0.5 }, box: { span: 0.7, ease: 'out' } },
  },
}));
