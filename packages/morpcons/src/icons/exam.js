/** @mc-source  Exam: ungraded ↔ graded — a teacher's loop circles the paper corner (cutting it) and the grade mark ticks in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, poly, rect } from '../shapes.js';

const G = [16.5, 7.4];

export default registerMorpCon(defineMorpCon({
  name: 'exam',
  title: 'Exam',
  category: 'learning',
  tier: 'free',
  tags: ['exam', 'test', 'grade', 'score', 'results'],
  states: ['ungraded', 'graded'],
  duration: 600,
  parts: {
    cut: { role: 'mask', d: circle(G[0], G[1], 6), fill: 1, origin: G, scale: 0, graded: { scale: 1 } },
    paper: { d: rect(3, 2, 16, 20, 2.5), mask: 'cut' },
    l1: { d: line(6.5, 6.5, 13, 6.5), graded: { d: line(6.5, 6.5, 8.5, 6.5) } },
    l2: { d: line(6.5, 10.5, 13, 10.5), graded: { d: line(6.5, 10.5, 8.5, 10.5) } },
    l3: { d: line(6.5, 14.5, 15.5, 14.5) },
    l4: { d: line(6.5, 18.5, 13, 18.5) },
    ring: { d: arc(G[0], G[1], 4.6, -130, 225), origin: G, draw: 0, rotate: -40, graded: { draw: 1, rotate: 0 } },
    mark: { d: poly([14.7, 9.6], [16.5, 5.1], [18.3, 9.6]), draw: 0, graded: { draw: 1 } },
  },
  transitions: {
    'ungraded>graded': {
      l1: { span: 0.35 },
      l2: { span: 0.35 },
      cut: { delay: 0.15, span: 0.4, ease: 'out' },
      ring: { delay: 0.15, span: 0.6, ease: 'out' },
      mark: { delay: 0.65, span: 0.35, ease: 'out', pop: 0.2 },
    },
    'graded>ungraded': {
      mark: { span: 0.3 },
      ring: { delay: 0.15, span: 0.5 },
      cut: { delay: 0.4, span: 0.4 },
      l1: { delay: 0.55, span: 0.45 },
      l2: { delay: 0.6, span: 0.4 },
    },
  },
}));
