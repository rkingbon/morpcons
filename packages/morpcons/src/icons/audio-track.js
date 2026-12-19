/** @mc-source  Audio Track: one ↔ two — the number in the speech bubble flips from 1 to 2. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, resample } from '../shapes.js';

const BUBBLE = 'M 6.5 4 L 17.5 4 Q 21 4 21 7.5 L 21 13.5 Q 21 17 17.5 17 L 11.5 17 L 7.5 20.5 L 7.5 17 L 6.5 17 Q 3 17 3 13.5 L 3 7.5 Q 3 4 6.5 4 Z';
const digit = (pts) => blob(resample(pts, 8, false), { closed: false });
const ONE = digit([[10.3, 9.2, 0], [12.4, 7.5, 0], [12.4, 13.5, 0]]);
const TWO = digit([[9.9, 9.4, 1], [12, 7.5, 1], [14.1, 9.4, 1], [9.9, 13.5, 0], [14.1, 13.5, 0]]);

export default registerMorpCon(defineMorpCon({
  name: 'audio-track',
  title: 'Audio Track',
  category: 'audio-video',
  tier: 'paid',
  tags: ['audio', 'track', 'language', 'dub'],
  states: ['one', 'two'],
  duration: 520,
  parts: {
    bubble: { d: BUBBLE, origin: [12, 10.5] },
    num: { d: ONE, origin: [12, 10.5], two: { d: TWO } },
  },
  timing: { bubble: { span: 0.5, pop: 0.08 }, num: { span: 1, ease: 'outBack', hop: -1 } },
}));
