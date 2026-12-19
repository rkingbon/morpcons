/** @mc-source  Presentation: idle ↔ presenting — the board on its stand flips up with a bounce and a mini chart rises on the slide. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'presentation',
  title: 'Presentation',
  category: 'documents',
  tier: 'paid',
  tags: ['presentation', 'slides', 'deck', 'pptx', 'pitch'],
  states: ['idle', 'presenting'],
  duration: 640,
  parts: {
    bar: { d: line(2, 3, 22, 3) },
    board: { d: 'M 21 3 L 21 14 A 2 2 0 0 1 19 16 L 5 16 A 2 2 0 0 1 3 14 L 3 3', origin: [12, 3] },
    legs: { d: poly([7, 21], [12, 16], [17, 21]) },
    chart: {
      d: poly([7.5, 8], [10.5, 8], [13.5, 8], [16.5, 8]),
      origin: [12, 3],
      presenting: { d: poly([7.5, 12], [10.5, 9], [13.5, 10.5], [16.5, 6.5]) },
    },
    line2: { d: line(7.5, 11.5, 13.5, 11.5), origin: [12, 3], presenting: { opacity: 0, d: line(7.5, 11.5, 7.5, 11.5) } },
  },
  timing: {
    board: { span: 0.55, pop: -0.08 },
    line2: { span: 0.4 },
    chart: { delay: 0.3, span: 0.7, ease: 'outBack' },
  },
  transitions: { 'presenting>idle': { chart: { delay: 0, span: 0.6 }, line2: { delay: 0.35, span: 0.65 } } },
}));
