/** @mc-source  Video File: idle ↔ playing — the play triangle on the page splits into pause bars. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'file-video',
  title: 'Video File',
  category: 'documents',
  tier: 'paid',
  tags: ['video file', 'mp4', 'movie', 'clip', 'media'],
  states: ['idle', 'playing'],
  duration: 480,
  parts: {
    page: { d: 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z' },
    fold: { d: 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8' },
    play: {
      d: polygon([10, 11.5], [15, 14.75], [15, 14.75], [10, 18]),
      playing: { d: polygon([10, 11.5], [10, 11.5], [10, 18], [10, 18]) },
    },
    bar: { d: line(15, 14.75, 15, 14.75), opacity: 0, playing: { d: line(14, 11.5, 14, 18), opacity: 1 } },
  },
  timing: { play: { ease: 'outBack' }, bar: { ease: 'outBack' } },
}));
