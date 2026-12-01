/** @mc-source  Caps Lock: off ↔ on — the outlined arrow fills solid with a lift and the bar below lights up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'caps-lock',
  title: 'Caps Lock',
  category: 'type',
  tier: 'free',
  tags: ['caps lock', 'uppercase', 'shift', 'keyboard', 'capitals', 'lock'],
  states: ['off', 'on'],
  duration: 460,
  parts: {
    arrow: {
      d: polygon([12, 3.5], [20, 11.5], [16, 11.5], [16, 15.5], [8, 15.5], [8, 11.5], [4, 11.5]),
      origin: [12, 10],
      on: { fill: 1 },
    },
    bar: { d: line(9, 20, 15, 20), opacity: 0.4, on: { d: line(8, 20, 16, 20), opacity: 1 } },
  },
  transitions: {
    'off>on': { arrow: { ease: 'out', hop: 1.5 }, bar: { delay: 0.3, span: 0.7, ease: 'outBack' } },
    'on>off': { arrow: { span: 0.7 }, bar: { span: 0.6 } },
  },
}));
