/** @mc-source  Workout Plan: todo ↔ done — the little dumbbell on the clipboard folds into a check mark. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'workout-plan',
  title: 'Workout Plan',
  category: 'fitness',
  tier: 'paid',
  tags: ['workout', 'plan', 'routine', 'program', 'training'],
  states: ['todo', 'done'],
  duration: 560,
  parts: {
    board: { d: rect(4.5, 4, 15, 18, 2) },
    clip: { d: rect(9, 2, 6, 4, 1) },
    plateL: { d: line(8.5, 10.5, 8.5, 15.5), done: { d: line(8.5, 13.5, 11, 16) } },
    bar: { d: line(8.5, 13, 15.5, 13), done: { d: line(11, 16, 15.5, 10.5) } },
    plateR: { d: line(15.5, 10.5, 15.5, 15.5), done: { d: line(15.5, 10.5, 15.5, 10.5), opacity: 0 } },
    text: { d: line(9, 18.5, 15, 18.5) },
  },
  transitions: {
    'todo>done': {
      plateR: { span: 0.45 },
      plateL: { delay: 0.15, span: 0.7, ease: 'outBack' },
      bar: { delay: 0.15, span: 0.7, ease: 'outBack' },
      board: { delay: 0.7, span: 0.3, pop: 0.05 },
    },
    'done>todo': { plateL: { span: 0.7 }, bar: { span: 0.7 }, plateR: { delay: 0.5, span: 0.5 } },
  },
}));
