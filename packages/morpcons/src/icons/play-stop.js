/** @mc-source  Play ↔ Stop — the triangle's tip splits and squares off into a stop block. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'play-stop',
  title: 'Play / Stop',
  category: 'audio-video',
  tier: 'free',
  tags: ['play', 'stop', 'media', 'player', 'video', 'audio', 'start', 'end'],
  states: ['play', 'stop'],
  duration: 420,
  parts: {
    shape: {
      d: polygon([7, 4.5], [19, 12], [19, 12], [7, 19.5]),
      fill: 1,
      stop: { d: polygon([6, 6], [18, 6], [18, 18], [6, 18]) },
    },
  },
  timing: { shape: { ease: 'outBack' } },
  transitions: {
    'play>stop': { shape: { pop: 0.06 } },
  },
}));
