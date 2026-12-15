/** @mc-source  Column Resize: idle ↔ dragging — the column edge slides right with its pair of arrows, widening the left column. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'resize-column',
  title: 'Column Resize',
  category: 'cursors',
  tier: 'paid',
  tags: ['column resize', 'width', 'table', 'drag', 'split', 'col'],
  states: ['idle', 'dragging'],
  duration: 480,
  parts: {
    frame: { d: rect(3, 4, 18, 16, 2) },
    edge: { d: line(10, 4, 10, 20), dragging: { d: line(14, 4, 14, 20) } },
    left: { d: poly([7.5, 10], [5.5, 12], [7.5, 14]), dragging: { d: poly([11.5, 10], [9.5, 12], [11.5, 14]) } },
    right: { d: poly([12.5, 10], [14.5, 12], [12.5, 14]), dragging: { d: poly([16.5, 10], [18.5, 12], [16.5, 14]), x: 0 } },
  },
  transitions: {
    'idle>dragging': {
      right: { span: 0.75, ease: 'inOut' },
      edge: { delay: 0.1, span: 0.75, ease: 'inOut' },
      left: { delay: 0.2, span: 0.75, ease: 'inOut' },
    },
    'dragging>idle': {
      left: { span: 0.75, ease: 'inOut' },
      edge: { delay: 0.1, span: 0.75, ease: 'inOut' },
      right: { delay: 0.2, span: 0.75, ease: 'inOut' },
    },
  },
  loops: {
    dragging: (t) => {
      const p = Math.sin((t / 1400) * Math.PI * 2) * 0.6;
      return { edge: { x: p }, left: { x: p }, right: { x: p } };
    },
  },
}));
