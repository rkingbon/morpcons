/** @mc-source  Checkpoint: idle → reached — the flag runs up its pole and fills in as it snaps taut at the top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const flag = (y) => polygon([7, y], [18, y + 2.75], [7, y + 5.5]);

export default registerMorpCon(defineMorpCon({
  name: 'checkpoint',
  title: 'Checkpoint',
  category: 'games',
  tier: 'paid',
  tags: ['checkpoint', 'save', 'point', 'flag', 'progress'],
  states: ['idle', 'reached'],
  duration: 640,
  parts: {
    pole: { d: line(7, 3, 7, 21) },
    base: { d: line(4, 21, 10, 21) },
    flag: { d: flag(13.5), reached: { d: flag(4), fill: 1 } },
  },
  transitions: {
    'idle>reached': {
      flag: { span: 0.7, ease: 'outBack' },
      pole: { delay: 0.6, span: 0.4, wiggle: 0 },
    },
    'reached>idle': { flag: { span: 0.6, ease: 'inOut' } },
  },
}));
