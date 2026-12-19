/** @mc-source  Polyhedron: wire ↔ solid — the d20's front triangle face fills in solid with a small pop while the faint back edges fade away. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar, polygon } from '../shapes.js';

const C = [12, 12.5];
const H = Array.from({ length: 6 }, (_, i) => polar(...C, 9.5, -90 + i * 60));
const T = [-90, 30, 150].map((a) => polar(...C, 5.2, a));

const parts = {
  hull: { d: polygon(...H) },
  face: { d: polygon(...T), origin: C, fill: 0, solid: { fill: 1 } },
};
const timing = { face: { delay: 0.2, span: 0.8, ease: 'out', pop: 0.1 } };
// each front vertex joins the hull vertex straight out from it
T.forEach((p, i) => {
  parts[`s${i}`] = { d: line(...p, ...H[2 * i]) };
});
// faint back edges: the remaining hull vertices to the front triangle's sides
[1, 3, 5].forEach((h, i) => {
  const a = T[i];
  const b = T[(i + 1) % 3];
  const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  parts[`k${i}`] = { d: line(...H[h], ...m), opacity: 0.35, solid: { opacity: 0 } };
  timing[`k${i}`] = { span: 0.5 };
});

export default registerMorpCon(defineMorpCon({
  name: 'polyhedron',
  title: 'Polyhedron',
  category: 'geometry',
  tier: 'paid',
  tags: ['polyhedron', 'icosahedron', 'faces', '3d', 'gem'],
  states: ['wire', 'solid'],
  duration: 600,
  parts,
  timing,
  transitions: {
    'solid>wire': { face: { delay: 0, span: 0.5 }, k0: { delay: 0.3, span: 0.6 }, k1: { delay: 0.3, span: 0.6 }, k2: { delay: 0.3, span: 0.6 } },
  },
}));
