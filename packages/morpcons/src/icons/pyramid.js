/** @mc-source  Pyramid: front ↔ rotated — the square-based pyramid turns on its axis, its hidden back edge sweeping into view. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const EL = (22 * Math.PI) / 180;
const S = 8;
const V = { A: [0, 1.15, 0], FL: [-1, -1, 1], FR: [1, -1, 1], BR: [1, -1, -1], BL: [-1, -1, -1] };
const FACES = { f: ['FL', 'FR', 'A'], r: ['FR', 'BR', 'A'], b: ['BR', 'BL', 'A'], l: ['BL', 'FL', 'A'] };
const EDGES = [['A', 'FL'], ['A', 'FR'], ['A', 'BR'], ['A', 'BL'], ['FL', 'FR'], ['FR', 'BR'], ['BR', 'BL'], ['BL', 'FL']];

function view(deg) {
  const t = (deg * Math.PI) / 180;
  const rot = ([x, y, z]) => [x * Math.cos(t) + z * Math.sin(t), y, -x * Math.sin(t) + z * Math.cos(t)];
  const P = (k) => {
    const [x, y, z] = rot(V[k]);
    return [12 + x * S * 0.95, 13.2 + (-y * Math.cos(EL) + z * Math.sin(EL)) * S];
  };
  // face visible when its outward normal points toward the viewer
  const seen = {};
  for (const [f, [a, b, c]] of Object.entries(FACES)) {
    const [p, q, r] = [a, b, c].map((k) => rot(V[k]));
    const u = [q[0] - p[0], q[1] - p[1], q[2] - p[2]];
    const w = [r[0] - p[0], r[1] - p[1], r[2] - p[2]];
    const nrm = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    seen[f] = nrm[1] * Math.sin(EL) + nrm[2] * Math.cos(EL) > 0.05;
  }
  const facesOf = (a, b) => Object.entries(FACES).filter(([, vs]) => vs.includes(a) && vs.includes(b)).map(([f]) => f);
  return EDGES.map(([a, b]) => {
    const fs = facesOf(a, b);
    // base edges also border the (never seen) bottom; they show only with their side face
    const vis = fs.some((f) => seen[f]);
    return { d: line(...P(a), ...P(b)), opacity: vis ? 1 : 0 };
  });
}
const F = view(-14);
const R = view(38);

const parts = {};
const timing = {};
EDGES.forEach((_, i) => {
  parts[`e${i}`] = { d: F[i].d, opacity: F[i].opacity, rotated: { d: R[i].d, opacity: R[i].opacity } };
  timing[`e${i}`] = { span: 1, ease: 'inOut' };
});

export default registerMorpCon(defineMorpCon({
  name: 'pyramid',
  title: 'Pyramid',
  category: 'geometry',
  tier: 'paid',
  tags: ['pyramid', '3d', 'tetrahedron', 'solid', 'apex'],
  states: ['front', 'rotated'],
  duration: 720,
  parts,
  timing,
}));
