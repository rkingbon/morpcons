/** @mc-source  Heatmap: cold ↔ hot — grid cells fill in one after another, spreading from the bottom-left corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const centers = [6, 12, 18];
const cells = {};
const order = [];
for (let row = 0; row < 3; row++) {
  for (let col = 0; col < 3; col++) {
    const dist = col + (2 - row); // 0 = bottom-left corner
    const heat = [1, 0.7, 0.45, 0.25, 0][dist];
    const name = `c${row}${col}`;
    const cx = centers[col];
    const cy = centers[row];
    cells[name] = {
      d: rect(cx - 1, cy - 1, 2, 2, 0.5),
      origin: [cx, cy],
      fill: 1,
      opacity: 0,
      scale: 0.3,
      hot: { opacity: heat, scale: heat ? 1 : 0.3 },
    };
    order.push([name, dist]);
  }
}

export default registerMorpCon(defineMorpCon({
  name: 'heatmap',
  title: 'Heatmap',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['heatmap', 'grid', 'density', 'intensity', 'matrix'],
  states: ['cold', 'hot'],
  duration: 640,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 2) },
    v1: { d: line(9, 3, 9, 21) },
    v2: { d: line(15, 3, 15, 21) },
    h1: { d: line(3, 9, 21, 9) },
    h2: { d: line(3, 15, 21, 15) },
    ...cells,
  },
  transitions: {
    'cold>hot': Object.fromEntries(order.map(([n, d]) => [n, { delay: d * 0.14, span: 0.44, ease: 'outBack' }])),
    'hot>cold': Object.fromEntries(order.map(([n, d]) => [n, { delay: (4 - d) * 0.1, span: 0.6 }])),
  },
}));
