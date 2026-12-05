/** @mc-source  Doorstep Delivery: idle ↔ delivered — the door steps aside as a box slides in and lands in front of it with a small bounce. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'doorstep',
  title: 'Doorstep Delivery',
  category: 'shipping',
  tier: 'paid',
  tags: ['doorstep', 'delivered', 'home delivery', 'porch', 'drop'],
  states: ['idle', 'delivered'],
  revert: { delivered: 1800 },
  duration: 600,
  parts: {
    door: { d: rect(6.5, 3, 11, 18, 1), delivered: { d: rect(3, 3, 10, 18, 1) } },
    knob: { d: circle(14.5, 12.5, 1), fill: 1, delivered: { d: circle(10.5, 12.5, 1) } },
    step: { d: line(2.5, 21, 21.5, 21) },
    box: { d: rect(15, 14.5, 6.5, 6.5, 1), opacity: 0, x: 6, delivered: { opacity: 1, x: 0 } },
    tape: { d: line(18.25, 14.5, 18.25, 17), opacity: 0, x: 6, delivered: { opacity: 1, x: 0 } },
  },
  transitions: {
    'idle>delivered': {
      door: { span: 0.6 }, knob: { span: 0.6 },
      box: { delay: 0.25, span: 0.75, ease: 'out', hop: 1 }, tape: { delay: 0.25, span: 0.75, ease: 'out', hop: 1 },
    },
    'delivered>idle': {
      box: { span: 0.5, ease: 'in' }, tape: { span: 0.5, ease: 'in' },
      door: { delay: 0.3, span: 0.7 }, knob: { delay: 0.3, span: 0.7 },
    },
  },
}));
