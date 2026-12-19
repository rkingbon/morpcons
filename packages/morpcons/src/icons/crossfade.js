/** @mc-source  Crossfade: off ↔ on — two hard-cut level shapes slide over each other into a crossing fade-out / fade-in X. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'crossfade',
  title: 'Crossfade',
  category: 'audio-video',
  tier: 'paid',
  tags: ['crossfade', 'blend', 'transition', 'mix'],
  states: ['off', 'on'],
  duration: 640,
  parts: {
    a: { d: poly([3, 5], [10.5, 5], [10.5, 17]), on: { d: poly([3, 5], [12, 11], [21, 17]) } },
    b: { d: poly([13.5, 17], [13.5, 5], [21, 5]), on: { d: poly([3, 17], [12, 11], [21, 5]) } },
    base: { d: line(3, 20, 21, 20) },
  },
  timing: { b: { delay: 0.12, span: 0.88 }, a: { span: 0.88 } },
}));
