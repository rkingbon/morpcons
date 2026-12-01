/** @mc-source  Learning Path: start → progress → done — the winding path's nodes fill one by one and a flag pops up on the last. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, poly } from '../shapes.js';

const N1 = [5, 19];
const N2 = [17.5, 14.5];
const N3 = [6.5, 9.5];
const R = 2.2;

export default registerMorpCon(defineMorpCon({
  name: 'learning-path',
  title: 'Learning Path',
  category: 'learning',
  tier: 'paid',
  tags: ['learning path', 'curriculum', 'journey', 'roadmap', 'progress'],
  states: ['start', 'progress', 'done'],
  duration: 560,
  parts: {
    seg1: { d: blob([[7.8, 19], [13.5, 19], [16.4, 17.2]], { closed: false }) },
    seg2: { d: blob([[15.3, 13.2], [12, 10.5], [9.3, 9.8]], { closed: false }) },
    n1: { d: circle(N1[0], N1[1], R), fill: 1, origin: N1 },
    n2: { d: circle(N2[0], N2[1], R), origin: N2, progress: { fill: 1 }, done: { fill: 1 } },
    n3: { d: circle(N3[0], N3[1], R), origin: N3, done: { fill: 1 } },
    pole: { d: line(N3[0], 7.3, N3[0], 2.5), draw: 0, done: { draw: 1 } },
    pennant: { d: poly([N3[0], 2.5], [11, 4], [N3[0], 5.5]), origin: [N3[0], 4], scale: 0, done: { scale: 1 } },
  },
  transitions: {
    'start>progress': { seg1: { span: 0.5, pop: 0.03 }, n2: { delay: 0.35, span: 0.65, pop: 0.3 } },
    'progress>done': {
      seg2: { span: 0.5, pop: 0.03 },
      n3: { delay: 0.3, span: 0.4, pop: 0.3 },
      pole: { delay: 0.45, span: 0.3, ease: 'out' },
      pennant: { delay: 0.65, span: 0.35, ease: 'outBack' },
    },
    'done>start': {
      pennant: { span: 0.3 },
      pole: { delay: 0.15, span: 0.3 },
      n3: { delay: 0.35, span: 0.4 },
      n2: { delay: 0.5, span: 0.4 },
    },
  },
}));
