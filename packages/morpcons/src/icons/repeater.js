/** @mc-source  Wi-Fi Extender: off ↔ on — the status light comes on and the arcs on both sides light up outward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

const DIM = 0.3;
const side = (r, a0, a1) => ({ d: arc(12, 12, r, a0, a1), origin: [12, 12], opacity: DIM, on: { opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'repeater',
  title: 'Wi-Fi Extender',
  category: 'networks',
  tier: 'paid',
  tags: ['extender', 'repeater', 'booster', 'range', 'wifi', 'coverage'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    box: { d: rect(9, 4.5, 6, 15, 2) },
    led: { d: circle(12, 8.5, 0.8), fill: 1, origin: [12, 8.5], opacity: DIM, on: { opacity: 1 } },
    vent: { d: line(12, 12.5, 12, 15.5) },
    inL: side(6.5, 145, 215),
    inR: side(6.5, -35, 35),
    outL: side(10, 148, 212),
    outR: side(10, -32, 32),
  },
  transitions: {
    'off>on': {
      led: { span: 0.35, pop: 0.6 },
      inL: { delay: 0.25, span: 0.4, pop: 0.06 }, inR: { delay: 0.25, span: 0.4, pop: 0.06 },
      outL: { delay: 0.45, span: 0.45, pop: 0.04 }, outR: { delay: 0.45, span: 0.45, pop: 0.04 },
    },
    'on>off': {
      outL: { span: 0.4 }, outR: { span: 0.4 },
      inL: { delay: 0.2, span: 0.4 }, inR: { delay: 0.2, span: 0.4 },
      led: { delay: 0.45, span: 0.4 },
    },
  },
}));
