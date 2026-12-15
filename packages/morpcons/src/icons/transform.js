/** @mc-source  Transform: small ↔ large — the corner handles drag outward and the box edges stretch after them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const handle = (x, y) => rect(x - 1.5, y - 1.5, 3, 3, 0.6);
const S = [7, 17];
const L = [4.5, 19.5];
const corners = [[0, 0], [1, 0], [1, 1], [0, 1]];
const parts = {};
corners.forEach(([i, j], n) => {
  parts[`h${n}`] = { d: handle(S[i], S[j]), fill: 1, large: { d: handle(L[i], L[j]) } };
});
// edges between the handles
const edge = ([a, b]) => {
  const g = 3;
  return [
    line(a + g, a, b - g, a),
    line(b, a + g, b, b - g),
    line(b - g, b, a + g, b),
    line(a, b - g, a, a + g),
  ];
};
const es = edge(S);
const el = edge(L);
es.forEach((d, n) => { parts[`e${n}`] = { d, large: { d: el[n] } }; });

export default registerMorpCon(defineMorpCon({
  name: 'transform',
  title: 'Transform',
  category: 'creative',
  tier: 'paid',
  tags: ['transform', 'scale', 'resize', 'handles'],
  states: ['small', 'large'],
  duration: 520,
  parts,
  timing: {
    ...Object.fromEntries([0, 1, 2, 3].map((n) => [`h${n}`, { span: 0.75, ease: 'outBack' }])),
    ...Object.fromEntries([0, 1, 2, 3].map((n) => [`e${n}`, { delay: 0.12, span: 0.88, ease: 'outBack' }])),
  },
  transitions: {
    'large>small': Object.fromEntries(Object.keys(parts).map((k) => [k, { ease: 'inOut' }])),
  },
}));
