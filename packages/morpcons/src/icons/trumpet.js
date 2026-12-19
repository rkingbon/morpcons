/** @mc-source  Trumpet: idle ↔ playing — the valves press and two notes puff out of the bell and drift up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const BELL = 'M 13 13.5 L 20.5 10 Q 21.8 15 20.5 20 L 13 16.5';
const note = (x, y, dx, dy) => ({
  d: circle(x, y, 1.5) + ' ' + line(x + 1.5, y, x + 1.5, y - 5),
  origin: [x, y], opacity: 0, scale: 0.4, x: -dx, y: dy,
  playing: { opacity: 1, scale: 1, x: 0, y: 0 },
});

export default registerMorpCon(defineMorpCon({
  name: 'trumpet',
  title: 'Trumpet',
  category: 'audio-video',
  tier: 'paid',
  tags: ['trumpet', 'brass', 'horn', 'jazz'],
  states: ['idle', 'playing'],
  duration: 680,
  parts: {
    pipe: { d: line(2.5, 15, 13, 15) },
    loop: { d: 'M 5.5 15 L 5.5 17.5 A 1.5 1.5 0 0 0 7 19 L 11.5 19 A 1.5 1.5 0 0 0 13 17.5 L 13 16.5' },
    valves: { d: [7, 9.5, 12].map((x) => line(x, 10.5, x, 15)).join(' '), playing: { y: 1 } },
    bell: { d: BELL + ' Z' },
    n1: note(13.5, 8.5, 2, 3),
    n2: note(18.5, 6, 3, 3),
  },
  timing: { valves: { span: 0.3 }, n1: { delay: 0.2, span: 0.55, ease: 'out' }, n2: { delay: 0.45, span: 0.55, ease: 'out' } },
  transitions: { 'playing>idle': { n1: { delay: 0, span: 0.5 }, n2: { delay: 0, span: 0.5 } } },
  loops: { playing: (t) => ({ n1: { y: -0.6 * Math.sin(t / 220) }, n2: { y: -0.6 * Math.sin(t / 220 + 1.6) } }) },
}));
