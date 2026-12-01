/** @mc-source  Data Table: loading ↔ loaded — faint placeholder rows fill with cell lines from top to bottom. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// [y, left cell end, right cell end]
const rows = [
  [12.5, 9.5, 17.5],
  [17, 8.5, 16],
];

const cells = {};
const order = [];
rows.forEach(([y, a, b], r) => {
  cells[`l${r}`] = { d: line(6.5, y, a, y), draw: 0.5, opacity: 0.35, loaded: { draw: 1, opacity: 1 } };
  cells[`r${r}`] = { d: line(13, y, b, y), draw: 0.5, opacity: 0.35, loaded: { draw: 1, opacity: 1 } };
  order.push(`l${r}`, `r${r}`);
});

export default registerMorpCon(defineMorpCon({
  name: 'datagrid',
  title: 'Data Table',
  category: 'data-visuals',
  tier: 'free',
  tags: ['table', 'data grid', 'rows', 'records', 'spreadsheet'],
  states: ['loading', 'loaded'],
  duration: 600,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 2.5) },
    header: { d: line(3, 8.5, 21, 8.5) },
    ...cells,
  },
  transitions: {
    'loading>loaded': Object.fromEntries(order.map((n, i) => [n, { delay: i * 0.13, span: 0.6, ease: 'out' }])),
    'loaded>loading': Object.fromEntries(order.map((n, i) => [n, { delay: (order.length - 1 - i) * 0.08, span: 0.7 }])),
  },
  loops: {
    // gentle shimmer on the placeholders while loading
    loading: (t) => Object.fromEntries(order.map((n, i) => [n, { opacity: 0.75 + 0.25 * Math.sin(t / 220 - Math.floor(i / 2) * 1.1) }])),
  },
}));
