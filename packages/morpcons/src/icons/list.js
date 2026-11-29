/** @mc-source  Bullets ↔ checklist — each bullet shrinks away and a check ticks in, row by row. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const YS = [5, 12, 19];
const parts = {};
const timing = {};
const back = {};
YS.forEach((y, i) => {
  parts[`dot${i}`] = { d: circle(4.5, y, 1), origin: [4.5, y], fill: 1, checklist: { scale: 0, opacity: 0 } };
  parts[`check${i}`] = { d: poly([3, y], [4.8, y + 1.8], [8.3, y - 1.8]), draw: 0, checklist: { draw: 1 } };
  parts[`line${i}`] = { d: line(11.5, y, 21, y) };
  timing[`dot${i}`] = { delay: i * 0.12, span: 0.35 };
  timing[`check${i}`] = { delay: 0.15 + i * 0.12, span: 0.55, ease: 'out', pop: 0.2 };
  back[`check${i}`] = { delay: i * 0.08, span: 0.35 };
  back[`dot${i}`] = { delay: 0.25 + i * 0.08, span: 0.5, ease: 'outBack' };
});

export default registerMorpCon(defineMorpCon({
  name: 'list',
  title: 'Bullets / Checklist',
  category: 'editor',
  tier: 'paid',
  tags: ['list', 'bullets', 'bulleted list', 'checklist', 'todo', 'tasks', 'checkbox', 'unordered'],
  states: ['bullets', 'checklist'],
  duration: 560,
  parts,
  timing,
  transitions: { 'checklist>bullets': back },
}));
