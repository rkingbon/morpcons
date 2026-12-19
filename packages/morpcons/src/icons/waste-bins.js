/** @mc-source  Sorting Bins: idle ↔ sorted — three items drop into three side-by-side bins as each lid lifts. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon, rect } from '../shapes.js';

const X = [4.5, 12, 19.5];
const parts = {};
const timing = {};
X.forEach((x, i) => {
  parts[`bin${i}`] = { d: `M ${x - 2.2} 10.5 L ${x - 1.7} 21 L ${x + 1.7} 21 L ${x + 2.2} 10.5` };
  parts[`lid${i}`] = { d: line(x - 2.4, 8.5, x + 2.4, 8.5) };
  timing[`lid${i}`] = { delay: 0.1 + i * 0.12, span: 0.5, hop: 2 };
});
const items = [circle(X[0], 3.5, 1.3), rect(X[1] - 1.2, 2.3, 2.4, 2.4, 0.3), polygon([X[2], 2.2], [X[2] + 1.4, 4.6], [X[2] - 1.4, 4.6])];
items.forEach((d, i) => {
  parts[`it${i}`] = { d, sorted: { y: 12 } };
  timing[`it${i}`] = { delay: i * 0.12, span: 0.6, ease: 'in' };
});

export default registerMorpCon(defineMorpCon({
  name: 'waste-bins',
  title: 'Sorting Bins',
  category: 'ecology',
  tier: 'paid',
  tags: ['bins', 'sorting', 'waste', 'recycling', 'trash'],
  states: ['idle', 'sorted'],
  duration: 720,
  parts,
  timing,
}));
