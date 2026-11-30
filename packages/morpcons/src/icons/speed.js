/** @mc-source  Playback speed: slow → normal → fast — the gauge needle swings across the dial. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const C = [12, 13.5];

export default registerMorpCon(defineMorpCon({
  name: 'speed',
  title: 'Speed',
  category: 'audio-video',
  tier: 'paid',
  tags: ['speed', 'playback rate', 'gauge', 'speedometer', 'slow', 'normal', 'fast', 'tempo'],
  states: ['slow', 'normal', 'fast'],
  duration: 560,
  parts: {
    dial: { d: arc(C[0], C[1], 9, 150, 390) },
    needle: { d: line(C[0], C[1], C[0], 7), origin: C, rotate: -60, normal: { rotate: 0 }, fast: { rotate: 60 } },
    hub: { d: circle(C[0], C[1], 1), fill: 1, origin: C },
  },
  timing: { needle: { ease: 'spring' } },
  transitions: {
    'normal>fast': { dial: { shake: 0.6 }, hub: { pop: 0.4 } },
    'fast>slow': { needle: { ease: 'outBack' } },
  },
}));
