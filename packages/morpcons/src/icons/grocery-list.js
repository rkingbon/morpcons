/** @mc-source  Grocery List: idle ↔ checked — the bullets swap for check marks that tick down the list one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const rows = [8.5, 12.5, 16.5];
const parts = {
  paper: { d: rect(4, 3, 16, 18, 2.5) },
};
rows.forEach((y, i) => {
  parts[`dot${i}`] = { d: circle(8.5, y, 0.8), fill: 1, origin: [8.5, y], checked: { scale: 0, opacity: 0 } };
  parts[`tick${i}`] = { d: poly([7, y], [8.3, y + 1.3], [10.3, y - 1.4]), draw: 0, checked: { draw: 1 } };
  parts[`line${i}`] = { d: line(12.5, y, 16.5, y) };
});

const stagger = (rev) => Object.fromEntries(rows.flatMap((_, i) => {
  const k = rev ? rows.length - 1 - i : i;
  return [
    [`tick${i}`, { delay: k * 0.22, span: 0.4, ease: 'out' }],
    [`dot${i}`, { delay: k * 0.22, span: 0.3 }],
  ];
}));

export default registerMorpCon(defineMorpCon({
  name: 'grocery-list',
  title: 'Grocery List',
  category: 'food',
  tier: 'paid',
  tags: ['grocery', 'list', 'shopping', 'checklist', 'errands'],
  states: ['idle', 'checked'],
  duration: 620,
  parts,
  transitions: {
    'idle>checked': stagger(false),
    'checked>idle': stagger(true),
  },
}));
