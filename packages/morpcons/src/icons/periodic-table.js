/** @mc-source  Periodic Table: idle ↔ highlighted — one block of the stepped grid pops up filled. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'periodic-table',
  title: 'Periodic Table',
  category: 'lab',
  tier: 'paid',
  tags: ['periodic', 'table', 'elements', 'chemistry', 'grid'],
  states: ['idle', 'highlighted'],
  duration: 480,
  parts: {
    frame: { d: 'M 3 3 L 9 3 L 9 9 L 15 9 L 15 3 L 21 3 L 21 21 L 3 21 Z' },
    r1: { d: line(3, 9, 21, 9) },
    r2: { d: line(3, 15, 21, 15) },
    c1: { d: line(9, 9, 9, 21) },
    c2: { d: line(15, 9, 15, 21) },
    cell: { d: polygon([10, 10], [14, 10], [14, 14], [10, 14]), origin: [12, 12], fill: 1, scale: 0, opacity: 0, highlighted: { scale: 1, opacity: 1 } },
  },
  transitions: {
    'idle>highlighted': { cell: { span: 0.8, ease: 'outBack', pop: 0.2 } },
    'highlighted>idle': { cell: { span: 0.6, ease: 'in' } },
  },
}));
