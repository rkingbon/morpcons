/** @mc-source  Parallel / Perpendicular: parallel ↔ perpendicular — the upper line swings 90° to stand on the lower one and a right-angle box draws into the corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const C = [12, 10.5];

export default registerMorpCon(defineMorpCon({
  name: 'parallel',
  title: 'Parallel / Perpendicular',
  category: 'geometry',
  tier: 'paid',
  tags: ['parallel', 'perpendicular', 'lines', 'right angle', 'align'],
  states: ['parallel', 'perpendicular'],
  duration: 640,
  parts: {
    base: { d: line(3, 18, 21, 18) },
    swing: { d: line(4.5, 10.5, 19.5, 10.5), origin: C, y: -2.5, perpendicular: { rotate: 90, y: 0 } },
    box: { d: poly([12, 14], [16, 14], [16, 18]), opacity: 0, draw: 0, perpendicular: { opacity: 1, draw: 1 } },
  },
  timing: {
    swing: { span: 0.75, ease: 'outBack' },
    box: { delay: 0.55, span: 0.45, ease: 'out' },
  },
  transitions: {
    'perpendicular>parallel': { box: { delay: 0, span: 0.3 }, swing: { delay: 0.15, span: 0.85, ease: 'inOut' } },
  },
}));
