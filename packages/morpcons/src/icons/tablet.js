/** @mc-source  Tablet: off ↔ on — the screen glow opens from a line of light and the home bar draws in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'tablet',
  title: 'Tablet',
  category: 'hardware',
  tier: 'free',
  tags: ['tablet', 'ipad', 'device', 'screen', 'touch', 'mobile'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    frame: { d: rect(2, 3.5, 20, 17, 2.5) },
    panel: {
      d: rect(5.5, 10.5, 13, 0.5, 0.25),
      fill: 1,
      opacity: 0,
      on: { d: rect(5.5, 6.5, 13, 7, 1), opacity: 1 },
    },
    bar: { d: line(10, 17.5, 14, 17.5), draw: 0.02, on: { draw: 1 } },
  },
  transitions: {
    'off>on': { frame: { pop: 0.03 }, panel: { span: 0.75, ease: 'out' }, bar: { delay: 0.45, span: 0.55, ease: 'out' } },
    'on>off': { bar: { span: 0.4 }, panel: { delay: 0.15, span: 0.85, ease: 'in' } },
  },
}));
