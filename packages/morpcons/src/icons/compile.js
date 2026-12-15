/** @mc-source  Compile: source → compiled — the curly braces fold out into the sides of a box and its edges draw in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// A straight segment written as a cubic, so it can bend into a brace curl.
const seg = (a, b) => `C ${f(a[0] + (b[0] - a[0]) / 3)} ${f(a[1] + (b[1] - a[1]) / 3)} ${f(a[0] + (2 * (b[0] - a[0])) / 3)} ${f(a[1] + (2 * (b[1] - a[1])) / 3)} ${b[0]} ${b[1]}`;
const brace = (s) => {
  const X = (x) => f(12 + s * (x - 12));
  return `M ${X(8.5)} 4 C ${X(6.5)} 4 ${X(6)} 4.8 ${X(6)} 6.5 L ${X(6)} 10 C ${X(6)} 11.2 ${X(5.4)} 12 ${X(4)} 12 C ${X(5.4)} 12 ${X(6)} 12.8 ${X(6)} 14 L ${X(6)} 17.5 C ${X(6)} 19.2 ${X(6.5)} 20 ${X(8.5)} 20`;
};
const side = (s) => {
  const P = (x, y) => [f(12 + s * (x - 12)), y];
  const a = P(12, 3), b = P(4, 7.5), c = P(4, 10), d = P(4, 12), e = P(4, 14), g = P(4, 16.5), h = P(12, 21);
  return `M ${a[0]} ${a[1]} ${seg(a, b)} L ${c[0]} ${c[1]} ${seg(c, d)} ${seg(d, e)} L ${g[0]} ${g[1]} ${seg(g, h)}`;
};

export default registerMorpCon(defineMorpCon({
  name: 'compile',
  title: 'Compile',
  category: 'developer',
  tier: 'paid',
  tags: ['compile', 'build', 'transpile', 'bundle', 'source', 'binary'],
  states: ['source', 'compiled'],
  duration: 600,
  parts: {
    left: { d: brace(1), compiled: { d: side(1) } },
    right: { d: brace(-1), compiled: { d: side(-1) } },
    lid: { d: poly([4, 7.5], [12, 12], [20, 7.5]), draw: 0, compiled: { draw: 1 } },
    spine: { d: line(12, 12, 12, 21), draw: 0, compiled: { draw: 1 } },
  },
  transitions: {
    'source>compiled': { left: { span: 0.7, ease: 'inOut' }, right: { span: 0.7, ease: 'inOut' }, lid: { delay: 0.5, span: 0.5, ease: 'out' }, spine: { delay: 0.65, span: 0.35, ease: 'out' } },
    'compiled>source': { spine: { span: 0.3 }, lid: { span: 0.4 }, left: { delay: 0.3, span: 0.7 }, right: { delay: 0.3, span: 0.7 } },
  },
}));
