/** @mc-source  Stacked Bar Chart: low ↔ high — each column grows and its upper segment lands on top with a bounce. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const xs = [8, 13, 18];
// [lower top, upper top] per column; the upper segment sits 3 above the lower one
const low = [[14.5, 11], [13, 9], [15, 12]];
const high = [[12, 6], [10, 4], [13.5, 8]];

const parts = {};
xs.forEach((x, i) => {
  parts[`lo${i}`] = { d: line(x, 17, x, low[i][0]), high: { d: line(x, 17, x, high[i][0]) } };
  parts[`up${i}`] = { d: line(x, low[i][0] - 3, x, low[i][1]), high: { d: line(x, high[i][0] - 3, x, high[i][1]) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'chart-stacked',
  title: 'Stacked Bar Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['stacked', 'bars', 'columns', 'segments', 'chart'],
  states: ['low', 'high'],
  duration: 620,
  parts: {
    axis: { d: 'M 3 3 L 3 19 A 2 2 0 0 0 5 21 L 21 21' },
    ...parts,
  },
  transitions: {
    'low>high': Object.fromEntries(xs.flatMap((_, i) => [
      [`lo${i}`, { delay: i * 0.1, span: 0.55, ease: 'out' }],
      [`up${i}`, { delay: 0.1 + i * 0.1, span: 0.65, ease: 'outBack' }],
    ])),
    'high>low': Object.fromEntries(xs.flatMap((_, i) => [
      [`up${i}`, { delay: i * 0.08, span: 0.6 }],
      [`lo${i}`, { delay: 0.1 + i * 0.08, span: 0.6 }],
    ])),
  },
}));
