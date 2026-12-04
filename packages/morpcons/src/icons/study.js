/** @mc-source  Study: idle ↔ studying — the desk lamp clicks on (shade fills) and light rays fall onto the open book. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, poly, polygon } from '../shapes.js';

// Shade: a dome centred at C, opening down-right toward the book.
const C = [10, 7.5];
const shade = arc(C[0], C[1], 4, 135, 315) + ' Z';
const ray = (x1, y1, x2, y2) => ({ d: line(x1, y1, x2, y2), draw: 0, opacity: 0, studying: { draw: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'study',
  title: 'Study',
  category: 'learning',
  tier: 'paid',
  tags: ['study', 'revise', 'homework', 'desk', 'focus'],
  states: ['idle', 'studying'],
  duration: 560,
  parts: {
    arm: { d: poly([3, 21], [3, 12.5], [7.2, 4.7]) },
    shade: { d: shade, origin: C, studying: { fill: 1 } },
    r1: ray(13, 12.5, 14, 14),
    r2: ray(15.5, 10, 17, 11.5),
    book: { d: polygon([11, 16], [15.5, 17.5], [21, 16], [21, 20], [15.5, 21.5], [11, 20]), origin: [16, 19] },
    spine: { d: line(15.5, 17.5, 15.5, 21.5) },
  },
  transitions: {
    'idle>studying': {
      shade: { span: 0.35, pop: 0.12 },
      r1: { delay: 0.3, span: 0.5, ease: 'out' },
      r2: { delay: 0.4, span: 0.5, ease: 'out' },
      book: { delay: 0.6, span: 0.4, pop: 0.04 },
    },
    'studying>idle': {
      r1: { span: 0.4 },
      r2: { span: 0.4 },
      shade: { delay: 0.3, span: 0.5 },
    },
  },
}));
