/** @mc-source  Molecule: idle ↔ rotating — the ball-and-stick nodes swing around the central atom. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const C = [12, 12.6];
const R0 = 2.3; // central atom
const ARMS = [
  { a: -90, dist: 7.6, r: 1.9 },
  { a: 30, dist: 7.6, r: 1.9 },
  { a: 150, dist: 7.6, r: 1.9 },
];
const SPIN = { rotating: { rotate: 60 } };

const parts = { core: { d: circle(...C, R0), origin: C } };
ARMS.forEach(({ a, dist, r }, i) => {
  const [x, y] = polar(...C, dist, a);
  parts[`atom${i}`] = { d: circle(x, y, r), origin: C, ...SPIN };
  parts[`bond${i}`] = { d: line(...polar(...C, R0 + 0.2, a), ...polar(...C, dist - r - 0.2, a)), origin: C, ...SPIN };
});
const spinning = Object.keys(parts).filter((k) => k !== 'core');

export default registerMorpCon(defineMorpCon({
  name: 'molecule',
  title: 'Molecule',
  category: 'lab',
  tier: 'free',
  tags: ['molecule', 'chemistry', 'bond', 'compound', 'structure'],
  states: ['idle', 'rotating'],
  duration: 600,
  parts,
  loops: {
    rotating: (t) => Object.fromEntries(spinning.map((k) => [k, { rotate: t * 0.05 }])),
  },
  timing: Object.fromEntries(spinning.map((k) => [k, { ease: 'in' }])),
  transitions: {
    'idle>rotating': { core: { pop: 0.15, span: 0.5 } },
    'rotating>idle': Object.fromEntries(spinning.map((k) => [k, { ease: 'out' }])),
  },
}));
