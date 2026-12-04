/** @mc-source  Quadrant Chart: empty ↔ plotted — dots drop into the top-right quadrant of the crossed square and one settles bottom-left. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const dots = [[15, 6.5], [18, 9.5], [7, 16.5]];
const parts = {
  box: { d: rect(3, 3, 18, 18, 2.5) },
  v: { d: line(12, 3.5, 12, 20.5) },
  h: { d: line(3.5, 12, 20.5, 12) },
};
const t1 = {};
const t2 = {};
dots.forEach(([x, y], i) => {
  parts[`p${i}`] = { d: circle(x, y - 4, 0), fill: 1, opacity: 0, plotted: { d: circle(x, y, 1), opacity: 1 } };
  t1[`p${i}`] = { delay: i * 0.18, span: 0.55, ease: 'outBack' };
  t2[`p${i}`] = { delay: (2 - i) * 0.08, span: 0.5, ease: 'in' };
});

export default registerMorpCon(defineMorpCon({
  name: 'quadrant',
  title: 'Quadrant Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['quadrant', 'matrix', '2x2', 'priority', 'positioning'],
  states: ['empty', 'plotted'],
  duration: 600,
  parts,
  transitions: { 'empty>plotted': t1, 'plotted>empty': t2 },
}));
