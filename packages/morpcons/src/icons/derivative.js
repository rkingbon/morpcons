/** @mc-source  Derivative: curve ↔ tangent — a point climbs the plotted hill and a tangent line rotates in to rest flat on its peak. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, poly } from '../shapes.js';

const f = (x) => 7.5 + 0.13 * (x - 13) ** 2;
const df = (x) => 0.26 * (x - 13);
const CURVE = blob([6, 8, 10, 12, 14, 16, 18, 20].map((x) => [x, f(x)]), { closed: false });
const tangent = (x0, len) => {
  const a = Math.atan(df(x0));
  const dx = Math.cos(a) * len;
  const dy = Math.sin(a) * len;
  return line(x0 - dx, f(x0) - dy, x0 + dx, f(x0) + dy);
};
const A = 7.5;
const B = 13;

export default registerMorpCon(defineMorpCon({
  name: 'derivative',
  title: 'Derivative',
  category: 'math',
  tier: 'paid',
  tags: ['derivative', 'slope', 'tangent', 'calculus', 'rate'],
  states: ['curve', 'tangent'],
  duration: 700,
  parts: {
    axes: { d: poly([3, 3], [3, 21], [21, 21]) },
    curve: { d: CURVE },
    tan: { d: tangent(A, 1.5), opacity: 0, tangent: { d: tangent(B, 6), opacity: 1 } },
    point: { d: circle(A, f(A), 1.2), fill: 1, tangent: { d: circle(B, f(B), 1.2) } },
  },
  timing: {
    point: { span: 0.75, ease: 'inOut' },
    tan: { delay: 0.15, span: 0.85, ease: 'outBack' },
  },
}));
