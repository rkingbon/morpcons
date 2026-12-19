/** @mc-source  Audiobook: closed ↔ playing — the book cover swings open and its play button rises above, sending out sound waves. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, polygon } from '../shapes.js';

const wave = (r) => ({ d: arc(11, 5.5, r, -42, 42), origin: [11, 5.5], opacity: 0, scale: 0.5, playing: { opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'audiobook',
  title: 'Audiobook',
  category: 'audio-video',
  tier: 'paid',
  tags: ['audiobook', 'listen', 'book', 'story'],
  states: ['closed', 'playing'],
  duration: 680,
  parts: {
    left: { d: polygon([6, 3], [18, 3], [18, 20.5], [6, 20.5]), playing: { d: polygon([2, 11], [12, 13], [12, 21], [2, 19.5]) } },
    right: { d: polygon([18, 3], [6, 3], [6, 20.5], [18, 20.5]), playing: { d: polygon([22, 11], [12, 13], [12, 21], [22, 19.5]) } },
    spine: { d: line(9, 3, 9, 20.5), playing: { d: line(12, 13, 12, 21) } },
    play: { d: polygon([11.5, 9.3], [15, 11.75], [11.5, 14.2]), playing: { d: polygon([7, 3], [10.5, 5.5], [7, 8]) } },
    w1: wave(3.5),
    w2: wave(6.2),
  },
  timing: { play: { span: 0.7, ease: 'out', hop: -1.5 }, w1: { delay: 0.5, span: 0.5, ease: 'out' }, w2: { delay: 0.6, span: 0.4, ease: 'out' } },
  transitions: { 'playing>closed': { w1: { delay: 0, span: 0.3 }, w2: { delay: 0, span: 0.3 } } },
  loops: { playing: (t) => ({ w1: { opacity: 0.65 + 0.35 * Math.cos(t / 240) }, w2: { opacity: 0.65 + 0.35 * Math.cos(t / 240 - 1.4) } }) },
}));
