/** @mc-source  Breakpoint: off ↔ on — the gutter circle fills with a pop and the halted line brightens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'breakpoint',
  title: 'Breakpoint',
  category: 'developer',
  tier: 'paid',
  tags: ['breakpoint', 'debug', 'pause', 'stop', 'gutter', 'code'],
  states: ['off', 'on'],
  duration: 440,
  parts: {
    gutter: { d: line(10, 3, 10, 21) },
    dot: { d: circle(5.5, 12, 2.5), origin: [5.5, 12], on: { fill: 1 } },
    l1: { d: line(14, 6, 21, 6), opacity: 0.6, on: { opacity: 0.45 } },
    l2: { d: line(14, 12, 21, 12), opacity: 0.6, on: { opacity: 1 } },
    l3: { d: line(14, 18, 19, 18), opacity: 0.6, on: { opacity: 0.45 } },
  },
  transitions: {
    'off>on': { dot: { pop: 0.22, ease: 'out' }, l2: { delay: 0.25, span: 0.75 } },
    'on>off': { dot: { span: 0.7 } },
  },
}));
