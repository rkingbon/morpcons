/** @mc-source  Keyframe: idle ↔ set — the diamond on the timeline pops and fills solid. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const C = [12, 12];

export default registerMorpCon(defineMorpCon({
  name: 'keyframe',
  title: 'Keyframe',
  category: 'audio-video',
  tier: 'paid',
  tags: ['keyframe', 'animation', 'timeline', 'motion'],
  states: ['idle', 'set'],
  duration: 480,
  parts: {
    tl: { d: line(2, 12, 5.5, 12) },
    tr: { d: line(18.5, 12, 22, 12) },
    diamond: { d: polygon([12, 5], [19, 12], [12, 19], [5, 12]), origin: C, set: { fill: 1 } },
  },
  timing: { diamond: { ease: 'outBack' } },
  transitions: { 'idle>set': { diamond: { pop: 0.18 } } },
}));
