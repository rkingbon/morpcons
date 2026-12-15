/** @mc-source  Set Square: idle ↔ aligned — the tilted triangle ruler slides along the baseline and snaps flat against it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const O = [11, 13];
const tri = { origin: O, rotate: -12, x: -1.5, y: -1.5, aligned: { rotate: 0, x: 0, y: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'set-square',
  title: 'Set Square',
  category: 'geometry',
  tier: 'paid',
  tags: ['set square', 'triangle ruler', 'drafting', 'right angle', 'tool'],
  states: ['idle', 'aligned'],
  duration: 640,
  parts: {
    rule: { d: line(2, 21, 22, 21) },
    outer: { d: polygon([5, 3], [5, 18], [20, 18]), ...tri },
    inner: { d: polygon([8, 10], [8, 15], [13, 15]), ...tri },
  },
  timing: {
    outer: { span: 1, ease: 'spring' },
    inner: { span: 1, ease: 'spring' },
  },
  transitions: {
    'aligned>idle': { outer: { span: 0.8, ease: 'inOut' }, inner: { span: 0.8, ease: 'inOut' } },
  },
}));
