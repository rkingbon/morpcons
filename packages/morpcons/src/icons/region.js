/** @mc-source  Region: idle ↔ selected — three diagonal hatch lines draw across the outlined region one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const SHAPE = [[4, 7.5], [10.5, 3.5], [17.5, 5], [20.5, 11.5], [17, 19.5], [9, 20.5], [3.5, 14.5]];
// hatch line x + y = c, clipped to the shape and pulled in 2.6 from the outline at each end
function hatch(c) {
  const hits = [];
  for (let i = 0; i < SHAPE.length; i++) {
    const [x1, y1] = SHAPE[i], [x2, y2] = SHAPE[(i + 1) % SHAPE.length];
    const a = x1 + y1 - c, b = x2 + y2 - c;
    if ((a <= 0 && b > 0) || (a > 0 && b <= 0)) {
      const t = a / (a - b);
      hits.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t]);
    }
  }
  hits.sort((p, q) => p[0] - q[0]);
  const [p, q] = [hits[0], hits[hits.length - 1]];
  const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
  const k = 2.6 / len;
  return line(p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, q[0] - (q[0] - p[0]) * k, q[1] - (q[1] - p[1]) * k);
}
const C = [17, 24, 31];

export default registerMorpCon(defineMorpCon({
  name: 'region',
  title: 'Region',
  category: 'maps',
  tier: 'paid',
  tags: ['region', 'area', 'zone', 'district', 'select'],
  states: ['idle', 'selected'],
  duration: 560,
  parts: {
    shape: { d: polygon(...SHAPE) },
    ...Object.fromEntries(C.map((c, i) => [`h${i}`, { d: hatch(c), draw: 0, selected: { draw: 1 } }])),
  },
  transitions: {
    'idle>selected': { shape: { pop: 0.05 }, h0: { span: 0.5, ease: 'out' }, h1: { delay: 0.2, span: 0.5, ease: 'out' }, h2: { delay: 0.4, span: 0.5, ease: 'out' } },
    'selected>idle': { h2: { span: 0.45 }, h1: { delay: 0.15, span: 0.45 }, h0: { delay: 0.3, span: 0.45 } },
  },
}));
