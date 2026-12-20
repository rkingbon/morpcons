/** @mc-source  Tasks → Won: the ticked clipboard pinches into a trophy cup, handles curl out and a star shines inside. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, poly, rect, sparkle } from '../shapes.js';

// Trophy: wide cup, short stem, flat foot. 12 points, clockwise from the cup's top-left rim.
const trophy = [
  [6.5, 3.5, 0], [17.5, 3.5, 0], [17.2, 8.2], [15, 12.2], [13, 13.8, 0], [13, 17.2, 0],
  [16.5, 20.5, 0], [7.5, 20.5, 0], [11, 17.2, 0], [11, 13.8, 0], [9, 12.2], [6.8, 8.2],
];
// Clipboard board: one point per trophy point, corners sharp where the trophy's are.
const board = [
  [5, 4, 0], [19, 4, 0], [19, 9.5], [19, 14], [19, 17.5, 0], [19, 21, 0],
  [14, 21, 0], [10, 21, 0], [5, 21, 0], [5, 17.5, 0], [5, 14], [5, 9.5],
];

const check = (y) => poly([7.8, y], [9.2, y + 1.4], [11.4, y - 1]);

export default registerMorpCon(defineMorpCon({
  name: 'checklist-trophy',
  title: 'Checklist to Trophy',
  category: 'work',
  tier: 'paid',
  tags: ['checklist', 'tasks', 'todo', 'clipboard', 'trophy', 'win', 'award', 'achievement', 'goal', 'complete'],
  states: ['tasks', 'won'],
  duration: 700,
  parts: {
    body: { d: blob(board), won: { d: blob(trophy) } },
    clip: { d: rect(9, 2, 6, 3.4, 1), origin: [12, 3.5], won: { scale: 0, opacity: 0 } },
    check1: { d: check(10), won: { draw: 0 } },
    line1: { d: line(13.6, 10, 16, 10), won: { draw: 0 } },
    check2: { d: check(15.5), won: { draw: 0 } },
    line2: { d: line(13.6, 15.5, 16, 15.5), won: { draw: 0 } },
    handleL: { d: blob([[6.7, 5.5], [3.6, 5.8], [3.8, 9.4], [7.6, 11]], { closed: false }), draw: 0, won: { draw: 1 } },
    handleR: { d: blob([[17.3, 5.5], [20.4, 5.8], [20.2, 9.4], [16.4, 11]], { closed: false }), draw: 0, won: { draw: 1 } },
    star: { d: sparkle(12, 8, 2.4, 0.9), fill: 1, scale: 0, origin: [12, 8], won: { scale: 1 } },
  },
  transitions: {
    'tasks>won': {
      check1: { span: 0.25 },
      line1: { span: 0.25 },
      check2: { delay: 0.05, span: 0.25 },
      line2: { delay: 0.05, span: 0.25 },
      clip: { span: 0.3 },
      body: { delay: 0.15, span: 0.65, ease: 'spring', hop: 1.5 },
      handleL: { delay: 0.55, span: 0.35, ease: 'out' },
      handleR: { delay: 0.55, span: 0.35, ease: 'out' },
      star: { delay: 0.7, span: 0.3, ease: 'outBack' },
    },
    'won>tasks': {
      star: { span: 0.25 },
      handleL: { span: 0.3 },
      handleR: { span: 0.3 },
      body: { delay: 0.15, span: 0.6, ease: 'inOut' },
      clip: { delay: 0.6, span: 0.4, ease: 'outBack' },
      check1: { delay: 0.65, span: 0.3 },
      line1: { delay: 0.7, span: 0.3 },
      check2: { delay: 0.7, span: 0.3 },
      line2: { delay: 0.75, span: 0.25 },
    },
  },
  loops: {
    won: (t) => ({ star: { scale: 1 + Math.sin(t / 300) * 0.1 } }),
  },
}));
