/** @mc-source  Play ↔ Pause — the triangle splits into two bars. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'play-pause',
  title: 'Play / Pause',
  category: 'audio-video',
  tier: 'free',
  tags: ['play', 'pause', 'media', 'video', 'audio', 'player'],
  states: ['play', 'pause'],
  duration: 380,
  parts: {
    left: {
      d: polygon([7, 4.5], [12, 7.4], [12, 16.6], [7, 19.5]),
      fill: 1,
      pause: { d: polygon([6.5, 5], [10, 5], [10, 19], [6.5, 19]) },
    },
    right: {
      d: polygon([12, 7.4], [19, 12], [19, 12], [12, 16.6]),
      fill: 1,
      pause: { d: polygon([14, 5], [17.5, 5], [17.5, 19], [14, 19]) },
    },
  },
  timing: { right: { delay: 0.08, span: 0.92 } },
}));
