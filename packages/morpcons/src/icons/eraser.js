/** @mc-source  Eraser idle ↔ erasing — the eraser slides along and the line beneath it disappears; it keeps scrubbing. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const O = [12, 11];

export default registerMorpCon(defineMorpCon({
  name: 'eraser',
  title: 'Eraser',
  category: 'creative',
  tier: 'paid',
  tags: ['eraser', 'erase', 'rubber', 'clear', 'remove', 'delete', 'clean', 'erasing'],
  states: ['idle', 'erasing'],
  duration: 560,
  parts: {
    body: { d: rect(5.5, 7.5, 13, 7, 2), origin: O, rotate: -45, x: -1.5, erasing: { x: 1.5 } },
    band: { d: line(10, 7.5, 10, 14.5), origin: O, rotate: -45, x: -1.5, erasing: { x: 1.5 } },
    // drawn from the right, so lowering `draw` erases it from the left
    paper: { d: line(21, 21, 3, 21), erasing: { draw: 0.6 } },
  },
  loops: {
    erasing: (t) => {
      const dx = 0.7 * Math.sin(t / 110);
      return { body: { x: dx }, band: { x: dx } };
    },
  },
  timing: {
    body: { ease: 'inOut' },
    band: { ease: 'inOut' },
    paper: { ease: 'inOut' },
  },
  transitions: {
    'erasing>idle': { paper: { delay: 0.3, span: 0.7, ease: 'out' } },
  },
}));
