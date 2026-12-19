/** @mc-source  Transcript: hidden ↔ shown — the speech bubble rises and text lines draw in beneath it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const bubble = (t, b) =>
  `M 5 ${t} L 19 ${t} Q 21 ${t} 21 ${t + 2} L 21 ${b - 2} Q 21 ${b} 19 ${b} L 10 ${b} L 6.5 ${b + 3} L 6.5 ${b} L 5 ${b} Q 3 ${b} 3 ${b - 2} L 3 ${t + 2} Q 3 ${t} 5 ${t} Z`;
const wave = 'M 8 10.5 L 8 12.5 M 10.7 9 L 10.7 14 M 13.3 8 L 13.3 15 M 16 10 L 16 13';

export default registerMorpCon(defineMorpCon({
  name: 'transcript',
  title: 'Transcript',
  category: 'audio-video',
  tier: 'paid',
  tags: ['transcript', 'text', 'speech', 'captions'],
  states: ['hidden', 'shown'],
  duration: 640,
  parts: {
    bubble: { d: bubble(4, 18), shown: { d: bubble(2, 11) } },
    wave: { d: wave, origin: [12, 11.5], shown: { y: -5, scale: 0.6 } },
    l1: { d: line(3, 17, 21, 17), draw: 0, shown: { draw: 1 } },
    l2: { d: line(3, 21, 15, 21), draw: 0, shown: { draw: 1 } },
  },
  timing: { bubble: { span: 0.55 }, wave: { span: 0.55 }, l1: { delay: 0.4, span: 0.4, ease: 'out' }, l2: { delay: 0.55, span: 0.45, ease: 'out' } },
  transitions: {
    'shown>hidden': { l2: { delay: 0, span: 0.3 }, l1: { delay: 0.1, span: 0.3 }, bubble: { delay: 0.35, span: 0.65 }, wave: { delay: 0.35, span: 0.65 } },
  },
}));
