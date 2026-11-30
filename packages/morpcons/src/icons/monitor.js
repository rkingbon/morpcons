/** @mc-source  Monitor off ↔ on — a line of light opens into a lit screen. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'monitor',
  title: 'Monitor',
  category: 'hardware',
  tier: 'paid',
  tags: ['monitor', 'display', 'screen', 'desktop', 'computer', 'power', 'on', 'off'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    frame: { d: rect(2, 3, 20, 14, 2) },
    stand: { d: line(12, 17, 12, 21) },
    base: { d: line(8, 21, 16, 21) },
    panel: {
      d: rect(11.5, 9.5, 1, 1, 0.5),
      fill: 1,
      opacity: 0,
      on: { d: rect(6, 7, 12, 6, 1), opacity: 1 },
    },
  },
  transitions: {
    'off>on': { frame: { pop: 0.04 }, panel: { ease: 'out' } },
    'on>off': { panel: { ease: 'in', span: 0.7 } },
  },
}));
