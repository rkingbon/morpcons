/** @mc-source  Windsock: limp ↔ full — the drooping sock swings up level with the wind and its stripes ripple. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
// sock: mouth A–D at the pole, tail B–C
const A = [5, 4], D = [5, 10];
const FULL = { B: [20.5, 6], C: [20.5, 8.5] };
const LIMP = { B: [12.5, 15.5], C: [10, 17.5] };
const sock = (s) => polygon(A, s.B, s.C, D);
const stripe = (s, t) => { const p = lerp(A, s.B, t), q = lerp(D, s.C, t); return line(p[0], p[1], q[0], q[1]); };

export default registerMorpCon(defineMorpCon({
  name: 'windsock',
  title: 'Windsock',
  category: 'sky',
  tier: 'paid',
  tags: ['windsock', 'wind', 'airport', 'direction', 'breeze'],
  states: ['limp', 'full'],
  duration: 650,
  parts: {
    pole: { d: line(5, 3, 5, 21.5) },
    sock: { d: sock(LIMP), full: { d: sock(FULL) } },
    s1: { d: stripe(LIMP, 0.36), full: { d: stripe(FULL, 0.36) } },
    s2: { d: stripe(LIMP, 0.68), full: { d: stripe(FULL, 0.68) } },
  },
  timing: {
    sock: { ease: 'outBack' }, s1: { ease: 'outBack' }, s2: { ease: 'outBack' },
  },
  transitions: {
    'full>limp': { sock: { ease: 'inOut' }, s1: { ease: 'inOut' }, s2: { ease: 'inOut' } },
  },
  loops: {
    full: (t) => {
      const w = (ph) => 0.35 * Math.sin(t / 220 - ph);
      return { s1: { y: w(0.8) }, s2: { y: w(1.6) } };
    },
  },
}));
