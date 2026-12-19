/** @mc-source  Audio File: idle ↔ playing — the music note bobs while sound waves pulse out beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const C = [10.5, 14.5];

export default registerMorpCon(defineMorpCon({
  name: 'file-audio',
  title: 'Audio File',
  category: 'documents',
  tier: 'paid',
  tags: ['audio file', 'mp3', 'wav', 'sound', 'recording'],
  states: ['idle', 'playing'],
  duration: 480,
  parts: {
    page: { d: 'M 14 3 L 7 3 A 2 2 0 0 0 5 5 L 5 19 A 2 2 0 0 0 7 21 L 17 21 A 2 2 0 0 0 19 19 L 19 8 Z' },
    fold: { d: 'M 14 3 L 14 6.5 A 1.5 1.5 0 0 0 15.5 8 L 19 8' },
    head: { d: circle(9, 17, 1.5) },
    stem: { d: line(10.5, 17, 10.5, 10.5) },
    w1: { d: arc(...C, 3, -45, 45), origin: C, opacity: 0.5, scale: 0.8, playing: { opacity: 1, scale: 1 } },
    w2: { d: arc(...C, 5.5, -40, 40), origin: C, opacity: 0, scale: 0.7, playing: { opacity: 1, scale: 1 } },
  },
  timing: { w1: { ease: 'outBack' }, w2: { delay: 0.15, span: 0.85, ease: 'outBack' } },
  loops: {
    playing: (t) => {
      const b = (t / 600) * Math.PI * 2;
      return {
        head: { y: Math.sin(b) * 0.5 },
        stem: { y: Math.sin(b) * 0.5 },
        w1: { opacity: 0.6 + 0.4 * Math.sin(b) },
        w2: { opacity: 0.6 + 0.4 * Math.sin(b - 1.5) },
      };
    },
  },
}));
