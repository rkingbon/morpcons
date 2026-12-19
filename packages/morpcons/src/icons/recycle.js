/** @mc-source  Recycle: idle ↔ recycling — the three chasing arrows of the triangle rotate one step around its centre. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polar } from '../shapes.js';

const C = [12, 13.4];
const V = [-90, 30, 150].map((a) => polar(C[0], C[1], 9.6, a));
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const f = (p) => `${+p[0].toFixed(2)} ${+p[1].toFixed(2)}`;
const arrow = (i) => {
  const A = V[(i + 2) % 3], B = V[i], N = V[(i + 1) % 3];
  const s = lerp(A, B, 0.56), c0 = lerp(A, B, 0.88), c1 = lerp(B, N, 0.12), e = lerp(B, N, 0.36);
  const len = Math.hypot(N[0] - B[0], N[1] - B[1]);
  const u = [(N[0] - B[0]) / len, (N[1] - B[1]) / len];
  const n = [-u[1], u[0]];
  const bk = [e[0] - u[0] * 2.1, e[1] - u[1] * 2.1];
  const w1 = [bk[0] + n[0] * 2, bk[1] + n[1] * 2], w2 = [bk[0] - n[0] * 2, bk[1] - n[1] * 2];
  return { d: `M ${f(s)} L ${f(c0)} Q ${f(B)} ${f(c1)} L ${f(e)} M ${f(w1)} L ${f(e)} L ${f(w2)}`, origin: C, recycling: { rotate: 120 } };
};

export default registerMorpCon(defineMorpCon({
  name: 'recycle',
  title: 'Recycle',
  category: 'ecology',
  tier: 'free',
  tags: ['recycle', 'reuse', 'waste', 'green', 'sustainable'],
  states: ['idle', 'recycling'],
  duration: 700,
  parts: { a0: arrow(0), a1: arrow(1), a2: arrow(2) },
  timing: { a0: { ease: 'outBack', span: 0.88 }, a1: { ease: 'outBack', delay: 0.06, span: 0.88 }, a2: { ease: 'outBack', delay: 0.12, span: 0.88 } },
}));
