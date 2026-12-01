/** @mc-source  Gantt Chart: planned ↔ in-progress — faint task bars fill solid left to right in a staircase. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// [start x, end x, row y, progress when planned, progress when in progress]
const tasks = [
  [7, 13.5, 6, 0.3, 1],
  [10.5, 17, 12, 0, 1],
  [14, 20.5, 18, 0, 0.45],
];

const parts = {};
tasks.forEach(([x1, x2, y, p0, p1], i) => {
  parts[`track${i}`] = { d: line(x1, y, x2, y), opacity: 0.3 };
  parts[`task${i}`] = { d: line(x1, y, x2, y), draw: p0, 'in-progress': { draw: p1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'chart-gantt',
  title: 'Gantt Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['gantt', 'project', 'schedule', 'tasks', 'roadmap'],
  states: ['planned', 'in-progress'],
  duration: 640,
  parts: {
    axis: { d: line(3, 3, 3, 21) },
    ...parts,
  },
  transitions: {
    'planned>in-progress': {
      task0: { span: 0.4, ease: 'linear' },
      task1: { delay: 0.3, span: 0.45, ease: 'linear' },
      task2: { delay: 0.7, span: 0.3, ease: 'out' },
    },
    'in-progress>planned': {
      task2: { span: 0.3 },
      task1: { delay: 0.2, span: 0.45 },
      task0: { delay: 0.55, span: 0.45 },
    },
  },
}));
