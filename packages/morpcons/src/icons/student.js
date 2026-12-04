/** @mc-source  Student: idle ↔ graduated — a mortarboard drops onto the figure's head (cutting the crown) and its tassel swings. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const board = polygon([4.5, 5.5], [12, 2], [19.5, 5.5], [12, 9]);
const drop = { origin: [12, 5.5], y: -5, opacity: 0, graduated: { y: 0, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'student',
  title: 'Student',
  category: 'learning',
  tier: 'paid',
  tags: ['student', 'learner', 'pupil', 'graduate', 'alumni'],
  states: ['idle', 'graduated'],
  duration: 580,
  parts: {
    capCut: { role: 'mask', d: board, fill: 1, ...drop },
    head: { d: circle(12, 9.5, 3.5), mask: 'capCut', origin: [12, 9.5] },
    body: { d: 'M 5 21.5 L 5 20.5 A 4.5 4.5 0 0 1 9.5 16 L 14.5 16 A 4.5 4.5 0 0 1 19 20.5 L 19 21.5' },
    board: { d: board, ...drop },
    tassel: { d: line(19.5, 5.5, 19.5, 9.5), origin: [19.5, 5.5], y: -5, opacity: 0, graduated: { y: 0, opacity: 1 } },
  },
  transitions: {
    'idle>graduated': {
      capCut: { span: 0.6, ease: 'in' },
      board: { span: 0.6, ease: 'in' },
      tassel: { span: 0.6, ease: 'in', wiggle: 0 },
      head: { delay: 0.55, span: 0.45, pop: 0.06 },
    },
    'graduated>idle': {
      capCut: { span: 0.6, ease: 'out' },
      board: { span: 0.6, ease: 'out' },
      tassel: { span: 0.6, ease: 'out' },
    },
  },
}));
