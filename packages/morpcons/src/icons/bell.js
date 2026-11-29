/** @mc-source  Notifications on ↔ off — rings when turned on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const slash = line(3.5, 3.5, 20.5, 20.5);

export default registerMorpCon(defineMorpCon({
  name: 'bell',
  title: 'Notifications',
  category: 'toggles',
  tier: 'paid',
  tags: ['bell', 'notification', 'alert', 'mute', 'alarm', 'reminder'],
  states: ['on', 'off'],
  duration: 600,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 0, off: { draw: 1 } },
    bell: {
      d: 'M 6 16.5 L 6 11 A 6 6 0 0 1 18 11 L 18 16.5 L 19.5 18 L 4.5 18 Z',
      origin: [12, 4],
      mask: 'gap',
    },
    clapper: { d: 'M 10.2 21 A 2 2 0 0 0 13.8 21', origin: [12, 4], mask: 'gap' },
    slash: { d: slash, draw: 0, off: { draw: 1 } },
  },
  transitions: {
    'off>on': {
      bell: { wiggle: 16, span: 1 },
      clapper: { wiggle: 22, span: 1 },
      slash: { span: 0.45 },
      gap: { span: 0.45 },
    },
    'on>off': { slash: { ease: 'out', span: 0.7 }, gap: { ease: 'out', span: 0.7 } },
  },
}));
