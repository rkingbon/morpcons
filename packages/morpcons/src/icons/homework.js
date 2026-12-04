/** @mc-source  Homework: todo ↔ done — the written lines inside the house fold into a check: the first bends, the second tucks away. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'homework',
  title: 'Homework',
  category: 'learning',
  tier: 'paid',
  tags: ['homework', 'assignment', 'study at home', 'task', 'school'],
  states: ['todo', 'done'],
  duration: 540,
  parts: {
    roof: { d: poly([3, 11], [12, 3.5], [21, 11]) },
    walls: { d: poly([5.5, 9.5], [5.5, 20], [18.5, 20], [18.5, 9.5]) },
    mark: {
      d: poly([9, 12.5], [12, 12.5], [15, 12.5]),
      done: { d: poly([8.8, 14.3], [11.2, 16.7], [15.5, 12]) },
    },
    l2: { d: line(9, 16.5, 13, 16.5), done: { d: line(11.2, 16.7, 11.2, 16.7), opacity: 0 } },
  },
  transitions: {
    'todo>done': {
      l2: { span: 0.4 },
      mark: { delay: 0.2, span: 0.8, ease: 'outBack' },
      roof: { delay: 0.6, span: 0.4, hop: 0.8 },
    },
    'done>todo': {
      mark: { span: 0.7 },
      l2: { delay: 0.45, span: 0.55, ease: 'out' },
    },
  },
}));
