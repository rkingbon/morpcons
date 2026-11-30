/** @mc-source  Tasks: todo ↔ done — each bullet on the clipboard grows into a check, one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const bullet = (y) => poly([8, y], [8, y], [8.01, y]);
const tick = (y) => poly([6.8, y + 0.1], [8, y + 1.3], [10.3, y - 1.1]);

export default registerMorpCon(defineMorpCon({
  name: 'tasks',
  title: 'Tasks',
  category: 'documents',
  tier: 'paid',
  tags: ['tasks', 'checklist', 'todo', 'clipboard', 'done', 'list', 'complete', 'checked'],
  states: ['todo', 'done'],
  duration: 640,
  parts: {
    board: { d: 'M 15.5 4 L 17.5 4 A 2 2 0 0 1 19.5 6 L 19.5 19.5 A 2 2 0 0 1 17.5 21.5 L 6.5 21.5 A 2 2 0 0 1 4.5 19.5 L 4.5 6 A 2 2 0 0 1 6.5 4 L 8.5 4' },
    clip: { d: rect(8.5, 2.5, 7, 3.5, 1), origin: [12, 4] },
    mark1: { d: bullet(11), done: { d: tick(11) } },
    mark2: { d: bullet(16), done: { d: tick(16) } },
    line1: { d: line(12.5, 11, 16, 11) },
    line2: { d: line(12.5, 16, 16, 16) },
  },
  transitions: {
    'todo>done': {
      mark1: { span: 0.5, ease: 'outBack' },
      mark2: { delay: 0.35, span: 0.5, ease: 'outBack' },
      clip: { delay: 0.7, span: 0.3, hop: 1 },
    },
    'done>todo': { mark2: { span: 0.5 }, mark1: { delay: 0.2, span: 0.5 } },
  },
}));
