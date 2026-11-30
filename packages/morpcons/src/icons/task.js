/** @mc-source  Task: todo → doing → done — a pie sweeps to half, then floods the circle with a check knocked out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, polar } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// wedge from 12 o'clock, clockwise by `span` degrees (two arcs, each ≤ 180°)
function wedge(r, span) {
  const [x0, y0] = polar(12, 12, r, -90);
  const [xm, ym] = polar(12, 12, r, -90 + span / 2);
  const [x1, y1] = polar(12, 12, r, -90 + span);
  return `M 12 12 L ${f(x0)} ${f(y0)} A ${f(r)} ${f(r)} 0 0 1 ${f(xm)} ${f(ym)} A ${f(r)} ${f(r)} 0 0 1 ${f(x1)} ${f(y1)} Z`;
}
const check = poly([7.5, 12.4], [10.6, 15.5], [16.5, 9.2]);

export default registerMorpCon(defineMorpCon({
  name: 'task',
  title: 'Task Status',
  category: 'alerts',
  tier: 'paid',
  tags: ['task', 'todo', 'doing', 'done', 'in progress', 'complete', 'checklist', 'status'],
  states: ['todo', 'doing', 'done'],
  duration: 520,
  parts: {
    knock: { role: 'mask', d: check, draw: 0, done: { draw: 1 } },
    ring: { d: circle(12, 12, 9) },
    pie: {
      d: wedge(4.5, 0.01),
      fill: 1,
      opacity: 0,
      mask: 'knock',
      doing: { d: wedge(4.5, 180), opacity: 1 },
      done: { d: wedge(4.5, 180), opacity: 1 },
    },
    disk: { d: circle(12, 12, 9), fill: 1, mask: 'knock', scale: 0.45, opacity: 0, done: { scale: 1, opacity: 1 } },
  },
  transitions: {
    'todo>doing': { pie: { ease: 'out' } },
    'doing>done': { disk: { span: 0.55, ease: 'outBack' }, knock: { delay: 0.45, span: 0.55, ease: 'out' } },
    'done>todo': { knock: { span: 0.3 }, disk: { delay: 0.1, span: 0.55, ease: 'in' }, pie: { delay: 0.3, span: 0.7, ease: 'inOut' } },
  },
}));
