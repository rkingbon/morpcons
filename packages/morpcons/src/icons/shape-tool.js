/** @mc-source  Shape Tool: square → circle → triangle — one outline of 24 cubic segments flows between the three primitives. */
import { defineMorpCon, registerMorpCon } from '../core.js';

// Every shape is 24 nodes joined by cubics, starting at the top-left and running clockwise.
// Node 3 is always top centre, so the three shapes line up symmetrically.
const f = (n) => Math.round(n * 1000) / 1000;
const N = 24;
function polyPath(nodes) {
  let d = `M ${f(nodes[0][0])} ${f(nodes[0][1])}`;
  for (let i = 0; i < N; i++) {
    const p = nodes[i];
    const q = nodes[(i + 1) % N];
    d += ` C ${f(p[0] + (q[0] - p[0]) / 3)} ${f(p[1] + (q[1] - p[1]) / 3)} ${f(p[0] + (2 * (q[0] - p[0])) / 3)} ${f(p[1] + (2 * (q[1] - p[1])) / 3)} ${f(q[0])} ${f(q[1])}`;
  }
  return d + ' Z';
}
// nodes spread along straight edges between corners at the given node indices
function edges(corners) {
  const nodes = [];
  for (let c = 0; c < corners.length; c++) {
    const [i0, p0] = corners[c];
    const [i1raw, p1] = corners[(c + 1) % corners.length];
    const i1 = i1raw > i0 ? i1raw : i1raw + N;
    for (let i = i0; i < i1; i++) {
      const t = (i - i0) / (i1 - i0);
      nodes[i % N] = [p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t];
    }
  }
  return nodes;
}
const square = polyPath(edges([[0, [4, 4]], [6, [20, 4]], [12, [20, 20]], [18, [4, 20]]]));
const triangle = polyPath(edges([[3, [12, 3.5]], [12, [20.5, 19.5]], [18, [3.5, 19.5]]]));
function circlePath(cx, cy, r) {
  const step = (2 * Math.PI) / N;
  const k = (4 / 3) * Math.tan(step / 4) * r;
  const P = (i) => {
    const a = -0.75 * Math.PI + i * step;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a), -Math.sin(a), Math.cos(a)];
  };
  let d = `M ${f(P(0)[0])} ${f(P(0)[1])}`;
  for (let i = 0; i < N; i++) {
    const [x0, y0, tx0, ty0] = P(i);
    const [x1, y1, tx1, ty1] = P(i + 1);
    d += ` C ${f(x0 + tx0 * k)} ${f(y0 + ty0 * k)} ${f(x1 - tx1 * k)} ${f(y1 - ty1 * k)} ${f(x1)} ${f(y1)}`;
  }
  return d + ' Z';
}
const circle = circlePath(12, 12, 9);

export default registerMorpCon(defineMorpCon({
  name: 'shape-tool',
  title: 'Shape Tool',
  category: 'creative',
  tier: 'free',
  tags: ['shapes', 'tool', 'draw', 'vector'],
  states: ['square', 'circle', 'triangle'],
  duration: 520,
  parts: {
    shape: { d: square, circle: { d: circle }, triangle: { d: triangle } },
  },
  timing: { shape: { ease: 'outBack', span: 1 } },
}));
