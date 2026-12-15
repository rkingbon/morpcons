/** @mc-source  Gears: idle ↔ meshing — a large and a small cog turn in opposite directions, their teeth meshing. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polar, polygon } from '../shapes.js';

const cog = (cx, cy, rIn, rOut, teeth, phase, half, base = 1.4) => {
  const pts = [];
  const step = 360 / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = phase + i * step;
    pts.push(polar(cx, cy, rIn, a - half * base), polar(cx, cy, rOut, a - half), polar(cx, cy, rOut, a + half), polar(cx, cy, rIn, a + half * base));
  }
  return polygon(...pts);
};
const A = [8.4, 8.4];
const B = [16.2, 16.2];
// big cog has a tooth pointing at the small cog (45°); the small cog has a gap there (225°)
const big = cog(A[0], A[1], 3.9, 5.5, 6, -75, 10);
const small = cog(B[0], B[1], 3.2, 4.6, 5, -99, 9, 1.3);
const RATIO = 6 / 5;

export default registerMorpCon(defineMorpCon({
  name: 'gears',
  title: 'Gears',
  category: 'workshop',
  tier: 'free',
  tags: ['gears', 'cogs', 'mechanism', 'engineering'],
  states: ['idle', 'meshing'],
  duration: 600,
  parts: {
    big: { d: big, origin: A, meshing: { rotate: 45 } },
    bigHub: { d: circle(A[0], A[1], 1.6) },
    small: { d: small, origin: B, meshing: { rotate: -45 * RATIO } },
    smallHub: { d: circle(B[0], B[1], 1.1) },
  },
  loops: {
    meshing: (t) => ({ big: { rotate: t / 30 }, small: { rotate: (-t / 30) * RATIO } }),
  },
  transitions: {
    'idle>meshing': { big: { ease: 'in' }, small: { ease: 'in' } },
    'meshing>idle': { big: { ease: 'out' }, small: { ease: 'out' } },
  },
}));
