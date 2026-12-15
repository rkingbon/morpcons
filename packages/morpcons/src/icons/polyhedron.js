/** @mc-source  Polyhedron: wire ↔ solid — the icosahedron's hidden back edges fade out as its front face fills in to a solid gem. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar, polygon } from '../shapes.js';

const C = [12, 12];
const H = Array.from({ length: 6 }, (_, i) => polar(...C, 9.6, -90 + i * 60));
const T = [-90, 30, 150].map((a) => polar(...C, 4.6, a));
const B = [90, 210, 330].map((a) => polar(...C, 4.6, a));
// front triangle vertex i touches hexagon vertices 2i-1, 2i, 2i+1
const spokes = [];
T.forEach((p, i) => [-1, 0, 1].forEach((k) => spokes.push([p, H[(2 * i + k + 6) % 6]])));
const back = { opacity: 0.3, solid: { opacity: 0 } };

const parts = {
  hull: { d: polygon(...H) },
  face: { d: polygon(...T), origin: C, fill: 0, solid: { fill: 1 } },
  backTri: { d: polygon(...B), ...back },
};
const timing = {
  face: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.08 },
  backTri: { span: 0.5, ease: 'inOut' },
};
spokes.forEach(([a, b], i) => {
  parts[`s${i}`] = { d: line(...a, ...b) };
});

export default registerMorpCon(defineMorpCon({
  name: 'polyhedron',
  title: 'Polyhedron',
  category: 'geometry',
  tier: 'paid',
  tags: ['polyhedron', 'icosahedron', 'faces', '3d', 'gem'],
  states: ['wire', 'solid'],
  duration: 640,
  parts,
  timing,
  transitions: {
    'solid>wire': { face: { delay: 0, span: 0.5 }, backTri: { delay: 0.25, span: 0.6 } },
  },
}));
