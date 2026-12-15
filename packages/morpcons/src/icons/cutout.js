/** @mc-source  Remove Background: with ↔ removed — the scenery fades, the person turns solid and the frame breaks into a dashed transparent edge. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

// gaps that cut the frame into a dashed outline
const gapLines = [
  // each starts outside the frame so its round cap is invisible until it grows in
  line(9, -0.5, 9, 5.5), line(15, -0.5, 15, 5.5), line(9, 24.5, 9, 18.5), line(15, 24.5, 15, 18.5),
  line(-0.5, 9, 5.5, 9), line(-0.5, 15, 5.5, 15), line(24.5, 9, 18.5, 9), line(24.5, 15, 18.5, 15),
];

export default registerMorpCon(defineMorpCon({
  name: 'cutout',
  title: 'Remove Background',
  category: 'ai',
  tier: 'paid',
  tags: ['remove background', 'cutout', 'mask', 'photo', 'isolate', 'matting'],
  states: ['with', 'removed'],
  duration: 560,
  parts: {
    gaps: { role: 'mask', d: gapLines.join(' '), maskWidth: 2.4, draw: 0, removed: { draw: 1 } },
    frame: { d: rect(3, 3, 18, 18, 2.5), mask: 'gaps' },
    sun: { d: circle(7.5, 7.5, 1.2), fill: 1, origin: [7.5, 7.5], removed: { scale: 0, opacity: 0 } },
    head: { d: circle(13.5, 10.5, 2.6), origin: [13.5, 15], removed: { fill: 1 } },
    body: { d: 'M 8.5 21 C 8.5 18 10.6 16.2 13.5 16.2 C 16.4 16.2 18.5 18 18.5 21', origin: [13.5, 15], removed: { fill: 1 } },
  },
  timing: {
    sun: { span: 0.4 },
    gaps: { delay: 0.1, span: 0.8, ease: 'linear' },
    head: { delay: 0.3, span: 0.6, pop: 0.08 },
    body: { delay: 0.3, span: 0.6, pop: 0.08 },
  },
}));
