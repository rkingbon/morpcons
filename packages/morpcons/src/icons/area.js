/** @mc-source  Area: outline ↔ filled — diagonal hatching sweeps across the inside of the plot, filling its region. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const SHAPE = [[3.5, 6], [15, 3], [21, 9.5], [18.5, 20.5], [5, 19]];
// segment of the line x − y = c inside the convex shape
function clip(c) {
  const hits = [];
  for (let i = 0; i < SHAPE.length; i++) {
    const [x1, y1] = SHAPE[i];
    const [x2, y2] = SHAPE[(i + 1) % SHAPE.length];
    const f1 = x1 - y1 - c;
    const f2 = x2 - y2 - c;
    if ((f1 <= 0 && f2 > 0) || (f1 > 0 && f2 <= 0)) {
      const t = f1 / (f1 - f2);
      hits.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t]);
    }
  }
  hits.sort((p, q) => p[0] - q[0]);
  return hits;
}

const parts = { plot: { d: polygon(...SHAPE) } };
const timing = {};
const CS = [-9, -3, 3, 9];
CS.forEach((c, i) => {
  const [p, q] = clip(c).map(([x, y], j) => (j ? [x - 1.4, y - 1.4] : [x + 1.4, y + 1.4]));
  parts[`h${i}`] = { d: line(...p, ...q), draw: 0, filled: { draw: 1 } };
  timing[`h${i}`] = { delay: i * 0.12, span: 0.5, ease: 'out' };
});

export default registerMorpCon(defineMorpCon({
  name: 'area',
  title: 'Area',
  category: 'geometry',
  tier: 'paid',
  tags: ['area', 'surface', 'fill', 'measure', 'region'],
  states: ['outline', 'filled'],
  duration: 760,
  parts,
  timing,
}));
