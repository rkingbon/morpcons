/** @mc-source  Shapes: scattered ↔ sorted — a tumbled triangle, circle and square slide out of their loose pile into a neat row. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polygon, rect } from '../shapes.js';

// drawn in their sorted spots (row at y = 12); scattered state offsets them into a pile
export default registerMorpCon(defineMorpCon({
  name: 'shapes',
  title: 'Shapes',
  category: 'geometry',
  tier: 'free',
  tags: ['shapes', 'geometry', 'primitives', 'objects', 'elements'],
  states: ['scattered', 'sorted'],
  duration: 680,
  parts: {
    ball: { d: circle(5, 12, 3), origin: [5, 12], x: 2.5, y: 5, scale: 1.25, sorted: { x: 0, y: 0, scale: 1 } },
    block: { d: rect(9, 9, 6, 6, 0.8), origin: [12, 12], x: 5, y: 4.5, rotate: 15, scale: 1.2, sorted: { x: 0, y: 0, rotate: 0, scale: 1 } },
    tri: { d: polygon([19, 9], [22, 15], [16, 15]), origin: [19, 12.5], x: -7, y: -6.5, rotate: -12, scale: 1.25, sorted: { x: 0, y: 0, rotate: 0, scale: 1 } },
  },
  timing: {
    ball: { span: 0.75, ease: 'outBack' },
    block: { delay: 0.1, span: 0.75, ease: 'outBack' },
    tri: { delay: 0.2, span: 0.8, ease: 'outBack' },
  },
  transitions: {
    'sorted>scattered': { ball: { delay: 0.2, span: 0.75 }, block: { delay: 0.1, span: 0.75 }, tri: { delay: 0, span: 0.8 } },
  },
}));
