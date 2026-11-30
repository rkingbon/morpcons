/** @mc-source  Picture-in-picture off ↔ on — the inner window shrinks into the corner and fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'pip',
  title: 'Picture in Picture',
  category: 'audio-video',
  tier: 'paid',
  tags: ['pip', 'picture in picture', 'mini player', 'float', 'window', 'video', 'overlay', 'minimize'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    screen: { d: rect(2, 4, 20, 16, 2.5) },
    mini: {
      d: rect(6.5, 8, 11, 8, 1.5),
      on: { d: rect(11.5, 11.5, 7, 5, 1), fill: 1 },
    },
  },
  timing: { mini: { ease: 'outBack' } },
  transitions: {
    'off>on': { mini: { pop: 0.1 } },
  },
}));
