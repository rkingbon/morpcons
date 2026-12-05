/** @mc-source  Light Switch: off ↔ on — the rocker paddle flips from the bottom half to the top half of its frame and fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'light-switch',
  title: 'Light Switch',
  category: 'household',
  tier: 'paid',
  tags: ['switch', 'light', 'wall', 'toggle', 'smart-home'],
  states: ['off', 'on'],
  duration: 380,
  parts: {
    plate: { d: rect(5, 2.5, 14, 19, 2.5) },
    frame: { d: rect(9, 6.5, 6, 11, 1.5) },
    paddle: { d: rect(9, 12, 6, 5.5, 1.5), on: { d: rect(9, 6.5, 6, 5.5, 1.5), fill: 1 } },
  },
  transitions: {
    'off>on': { paddle: { ease: 'outBack' } },
    'on>off': { paddle: { ease: 'outBack' } },
  },
}));
