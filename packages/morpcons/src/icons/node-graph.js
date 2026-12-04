/** @mc-source  Node Graph: sparse ↔ connected — loose dots pull together into rings and link lines draw between them into a web. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const R = 2.5;
const dense = { a: [6, 6], b: [18, 6], c: [12, 12.5], d: [6, 18], e: [18, 18] };
const loose = { a: [4.5, 9], b: [14, 3.5], c: [9.5, 14], d: [6.5, 20], e: [20, 15] };
const edges = [['a', 'c'], ['b', 'c'], ['c', 'd'], ['c', 'e'], ['d', 'e']];

// Link between two nodes, trimmed so it ends on each ring.
function link(P, a, b, trim) {
  const [x1, y1] = P[a];
  const [x2, y2] = P[b];
  const d = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / d;
  const uy = (y2 - y1) / d;
  return line(x1 + ux * trim, y1 + uy * trim, x2 - ux * trim, y2 - uy * trim);
}

const parts = {};
for (const k of Object.keys(dense)) {
  parts[k] = {
    d: circle(...loose[k], 1.3),
    fill: 1,
    connected: { d: circle(...dense[k], R), fill: 0 },
  };
}
edges.forEach(([a, b], i) => {
  parts[`e${i}`] = { d: link(loose, a, b, 1.6), draw: 0, connected: { d: link(dense, a, b, R), draw: 1 } };
});

const t1 = {};
const t2 = {};
Object.keys(dense).forEach((k, i) => {
  t1[k] = { delay: i * 0.04, span: 0.6, ease: 'out' };
  t2[k] = { delay: 0.28 + i * 0.04, span: 0.56, ease: 'outBack' };
});
edges.forEach((_, i) => {
  t1[`e${i}`] = { delay: 0.5 + i * 0.05, span: 0.3, ease: 'out' };
  t2[`e${i}`] = { span: 0.35 };
});

export default registerMorpCon(defineMorpCon({
  name: 'node-graph',
  title: 'Node Graph',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['graph', 'nodes', 'network', 'relations', 'links'],
  states: ['sparse', 'connected'],
  duration: 650,
  parts,
  transitions: { 'sparse>connected': t1, 'connected>sparse': t2 },
}));
