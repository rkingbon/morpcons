/** @mc-source  Noise Cancelling: off ↔ on — the noisy waves heading into the ear cup flatten into calm straight lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const wave = (y, a) => `M 2.5 ${y} Q 4.25 ${y - a} 6 ${y} Q 7.75 ${y + a} 9.5 ${y} Q 11.25 ${y - a} 13 ${y}`;

export default registerMorpCon(defineMorpCon({
  name: 'noise-cancel',
  title: 'Noise Cancelling',
  category: 'audio-video',
  tier: 'paid',
  tags: ['noise', 'cancelling', 'anc', 'quiet'],
  states: ['off', 'on'],
  duration: 600,
  parts: {
    band: { d: 'M 18.5 11 L 18.5 10 A 8 8 0 0 0 4.5 7' },
    cup: { d: rect(16, 11, 5, 9, 2), on: { fill: 1 } },
    w1: { d: wave(13.5, 2.6), on: { d: wave(13.5, 0), opacity: 0.6 } },
    w2: { d: wave(18.5, 2.6), on: { d: wave(18.5, 0), opacity: 0.6 } },
  },
  timing: { w1: { ease: 'out' }, w2: { delay: 0.15, span: 0.85, ease: 'out' } },
}));
