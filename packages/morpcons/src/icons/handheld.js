/** @mc-source  Handheld: off ↔ on — the screen lights with a hopping pixel hero and the d-pad clicks in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'handheld',
  title: 'Handheld',
  category: 'games',
  tier: 'paid',
  tags: ['handheld', 'console', 'portable', 'gaming', 'device'],
  states: ['off', 'on'],
  duration: 500,
  parts: {
    hero: { role: 'mask', d: circle(12, 9.6, 0.5), fill: 1, maskWidth: 0.6, opacity: 0, on: { opacity: 1 } },
    body: { d: rect(5, 2, 14, 20, 2.5) },
    screen: { d: rect(8, 5, 8, 6.5, 1), mask: 'hero', on: { fill: 1 } },
    dpadH: { d: line(7.8, 16.5, 11.2, 16.5), origin: [9.5, 16.5] },
    dpadV: { d: line(9.5, 14.8, 9.5, 18.2), origin: [9.5, 16.5] },
    btnA: { d: circle(15.8, 15.4, 0.9), fill: 1 },
    btnB: { d: circle(14, 17.6, 0.9), fill: 1 },
  },
  transitions: {
    'off>on': {
      dpadH: { span: 0.4, pop: -0.25 }, dpadV: { span: 0.4, pop: -0.25 },
      screen: { delay: 0.2, span: 0.6, ease: 'out' }, hero: { delay: 0.55, span: 0.45 },
    },
    'on>off': { hero: { span: 0.3 }, screen: { delay: 0.1, span: 0.6 } },
  },
  loops: {
    on: (t) => ({ hero: { y: -1.4 * Math.abs(Math.sin(t / 260)) } }),
  },
}));
