/** @mc-source  Switch off ↔ on — the knob slides across and the track fills around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'switch',
  title: 'Switch',
  category: 'actions',
  tier: 'free',
  tags: ['switch', 'toggle', 'on', 'off', 'enable', 'disable', 'setting', 'control'],
  states: ['off', 'on'],
  duration: 420,
  parts: {
    // the knob reads as a hole once the track is filled
    hole: { role: 'mask', d: circle(8, 12, 3), fill: 1, maskWidth: 1, opacity: 0, on: { d: circle(16, 12, 3), opacity: 1 } },
    track: { d: rect(2, 6, 20, 12, 6), mask: 'hole', on: { fill: 1 } },
    knob: { d: circle(8, 12, 3), on: { d: circle(16, 12, 3), opacity: 0 } },
  },
  timing: {
    hole: { ease: 'outBack' },
    knob: { ease: 'outBack' },
  },
  transitions: {
    'off>on': { track: { delay: 0.15, span: 0.85 } },
    'on>off': { track: { span: 0.7 } },
  },
}));
