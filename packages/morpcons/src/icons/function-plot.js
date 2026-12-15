/** @mc-source  Function Plot: flat ↔ curved — the straight line on the axes bends into a parabola. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const cubic = (p0, c1, c2, p3) => `M ${p0[0]} ${p0[1]} C ${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p3[0]} ${p3[1]}`;
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const A = [6, 17.5];
const B = [20.5, 4];
const LINE = cubic(A, lerp(A, B, 1 / 3), lerp(A, B, 2 / 3), B);
// parabola: vertex (14.25, 15), arms up to (8, 3) and (20.5, 3)
const PARA = cubic([8, 3], [8 + (2 / 3) * 6.25, 3 + (2 / 3) * 24], [20.5 - (2 / 3) * 6.25, 3 + (2 / 3) * 24], [20.5, 3]);

export default registerMorpCon(defineMorpCon({
  name: 'function-plot',
  title: 'Function Plot',
  category: 'math',
  tier: 'paid',
  tags: ['function', 'plot', 'parabola', 'graph', 'y=f(x)'],
  states: ['flat', 'curved'],
  duration: 720,
  parts: {
    xaxis: { d: line(2.5, 19.5, 21, 19.5) },
    yaxis: { d: line(4, 3, 4, 21.5) },
    plot: { d: LINE, curved: { d: PARA } },
  },
  timing: {
    plot: { span: 1, ease: 'spring' },
  },
  transitions: {
    'curved>flat': { plot: { span: 0.9, ease: 'outBack' } },
  },
}));
