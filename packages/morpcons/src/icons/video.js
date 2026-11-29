/** @mc-source  Video call on ↔ off — a slash cuts the screen with the caller in it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const slash = line(3.5, 3.5, 20.5, 20.5);

export default registerMorpCon(defineMorpCon({
  name: 'video',
  title: 'Video Call',
  category: 'devices',
  tier: 'paid',
  tags: ['video', 'video call', 'meeting', 'conference', 'participant', 'stream', 'on', 'off'],
  states: ['on', 'off'],
  duration: 440,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 0, off: { draw: 1 } },
    screen: { d: rect(2.5, 4.5, 19, 15, 2.5), mask: 'gap' },
    head: { d: circle(12, 10, 2.5), mask: 'gap', origin: [12, 10] },
    shoulders: { d: 'M 8.5 19.5 A 3.5 3.5 0 0 1 15.5 19.5', mask: 'gap', origin: [12, 19.5] },
    slash: { d: slash, draw: 0, off: { draw: 1 } },
  },
  timing: { slash: { ease: 'out' }, gap: { ease: 'out' } },
  transitions: {
    'off>on': {
      slash: { span: 0.5 },
      gap: { span: 0.5 },
      head: { delay: 0.3, span: 0.7, pop: 0.25, hop: 1 },
      shoulders: { delay: 0.35, span: 0.65, pop: 0.12 },
    },
  },
}));
