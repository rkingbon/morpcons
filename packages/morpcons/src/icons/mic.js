/** @mc-source  Microphone on ↔ muted */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const slash = line(3.5, 3.5, 20.5, 20.5);

export default registerMorpCon(defineMorpCon({
  name: 'mic',
  title: 'Microphone',
  category: 'audio-video',
  tier: 'paid',
  tags: ['microphone', 'mic', 'mute', 'audio', 'voice', 'record', 'call'],
  states: ['on', 'off'],
  duration: 420,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 0, off: { draw: 1 } },
    capsule: { d: rect(9, 2.5, 6, 11.5, 3), mask: 'gap', origin: [12, 8] },
    stand: { d: 'M 5 11 A 7 7 0 0 0 19 11', mask: 'gap' },
    stem: { d: line(12, 18, 12, 21.5), mask: 'gap' },
    slash: { d: slash, draw: 0, off: { draw: 1 } },
  },
  timing: { slash: { ease: 'out' }, gap: { ease: 'out' } },
  transitions: { 'off>on': { capsule: { pop: 0.1 } } },
}));
