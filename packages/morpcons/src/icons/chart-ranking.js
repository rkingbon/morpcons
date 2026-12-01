/** @mc-source  Ranking Chart: unsorted ↔ sorted — mixed-length bars slide into rows from longest to shortest. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const rows = [6, 10, 14, 18];
// bar end x and its row index unsorted → sorted
const bars = [
  { end: 13, from: 0, to: 2 },
  { end: 20, from: 1, to: 0 },
  { end: 10, from: 2, to: 3 },
  { end: 16.5, from: 3, to: 1 },
];

const parts = {};
bars.forEach((b, i) => {
  parts[`b${i}`] = { d: line(7, rows[b.from], b.end, rows[b.from]), sorted: { d: line(7, rows[b.to], b.end, rows[b.to]) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'chart-ranking',
  title: 'Ranking Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['ranking', 'horizontal bars', 'leaderboard', 'top', 'sorted'],
  states: ['unsorted', 'sorted'],
  duration: 600,
  parts: {
    axis: { d: line(3, 3, 3, 21) },
    ...parts,
  },
  timing: Object.fromEntries(bars.map((_, i) => [`b${i}`, { delay: i * 0.08, span: 0.76, ease: 'inOut' }])),
}));
