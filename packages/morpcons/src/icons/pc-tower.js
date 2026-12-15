/** @mc-source  PC Tower: off ↔ on — the power button lights and the side vents draw in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'pc-tower',
  title: 'PC Tower',
  category: 'hardware',
  tier: 'paid',
  tags: ['pc', 'desktop', 'tower', 'computer', 'workstation', 'case'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    case: { d: rect(6, 2, 12, 20, 2.5) },
    bay: { d: line(9, 5.5, 15, 5.5) },
    vent1: { d: line(9, 8.75, 15, 8.75), draw: 0, on: { draw: 1 } },
    vent2: { d: line(9, 12, 15, 12), draw: 0, on: { draw: 1 } },
    power: { d: circle(12, 17, 2), origin: [12, 17], on: { fill: 1 } },
  },
  transitions: {
    'off>on': {
      power: { span: 0.4, ease: 'out', pop: 0.3 },
      vent1: { delay: 0.3, span: 0.5, ease: 'out' },
      vent2: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'on>off': { vent2: { span: 0.4 }, vent1: { delay: 0.15, span: 0.4 }, power: { delay: 0.4, span: 0.6 } },
  },
}));
