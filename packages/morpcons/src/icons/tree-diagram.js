/** @mc-source  Probability Tree: collapsed ↔ expanded — branches split from the root dot into two, then each forks again into four end dots. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const R = [12, 4];
const M = [[7, 12], [17, 12]];
const L = [[4, 20], [10, 20], [14, 20], [20, 20]];
const leaf = (i) => {
  const m = M[i >> 1];
  return {
    branch: { d: line(m[0], m[1], L[i][0], L[i][1]), draw: 0, opacity: 0, expanded: { draw: 1, opacity: 1 } },
    dot: { d: circle(m[0], m[1], 1.3), fill: 1, opacity: 0, expanded: { d: circle(L[i][0], L[i][1], 1.3), opacity: 1 } },
  };
};
const toward = ([x, y], k = 2.4) => { const l = Math.hypot(x - R[0], y - R[1]); return [x - ((x - R[0]) / l) * k, y - ((y - R[1]) / l) * k]; };
const leaves = [0, 1, 2, 3].map(leaf);

export default registerMorpCon(defineMorpCon({
  name: 'tree-diagram',
  title: 'Probability Tree',
  category: 'math',
  tier: 'paid',
  tags: ['probability', 'tree', 'outcomes', 'branches', 'chance'],
  states: ['collapsed', 'expanded'],
  duration: 760,
  parts: {
    root: { d: circle(R[0], R[1], 1.8), fill: 1 },
    up: { d: line(R[0], R[1], ...toward(M[0])), expanded: { d: line(R[0], R[1], ...M[0]) } },
    down: { d: line(R[0], R[1], ...toward(M[1])), expanded: { d: line(R[0], R[1], ...M[1]) } },
    midA: { d: circle(M[0][0], M[0][1], 2.2), fill: 0, expanded: { d: circle(M[0][0], M[0][1], 1.2), fill: 1 } },
    midB: { d: circle(M[1][0], M[1][1], 2.2), fill: 0, expanded: { d: circle(M[1][0], M[1][1], 1.2), fill: 1 } },
    ...Object.fromEntries(leaves.flatMap((l, i) => [[`b${i}`, l.branch], [`d${i}`, l.dot]])),
  },
  timing: {
    up: { span: 0.4, ease: 'out' },
    down: { span: 0.4, ease: 'out' },
    midA: { span: 0.4, ease: 'out' },
    midB: { span: 0.4, ease: 'out' },
    ...Object.fromEntries([0, 1, 2, 3].flatMap((i) => [[`b${i}`, { delay: 0.2 + i * 0.06, span: 0.55, ease: 'out' }], [`d${i}`, { delay: 0.2 + i * 0.06, span: 0.62, ease: 'outBack' }]])),
  },
  transitions: {
    'expanded>collapsed': Object.fromEntries([0, 1, 2, 3].flatMap((i) => [[`b${i}`, { delay: 0, span: 0.55, ease: 'in' }], [`d${i}`, { delay: 0, span: 0.55, ease: 'in' }]])),
  },
}));
