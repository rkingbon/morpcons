/** @mc-source  Stroke Dash: solid ↔ dashed — the square's border breaks apart into evenly spaced dashes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

// Border of a 4..20 square: four corner pieces and four side dashes.
// Solid: the pieces meet end to end. Dashed: every piece shrinks towards its own centre.
const A = 4;
const B = 20;
const corner = (cx, cy, sx, sy, arm) => poly([cx + sx * arm, cy], [cx, cy], [cx, cy + sy * arm]);
const C = [[A, A, 1, 1], [B, A, -1, 1], [B, B, -1, -1], [A, B, 1, -1]];
const parts = {};
C.forEach(([cx, cy, sx, sy], i) => {
  parts[`c${i}`] = { d: corner(cx, cy, sx, sy, 5), dashed: { d: corner(cx, cy, sx, sy, 2.5) } };
});
const mid = (i, from, to) => {
  const m = 12;
  const lines = [
    (a, b) => line(a, A, b, A),
    (a, b) => line(B, a, B, b),
    (a, b) => line(b, B, a, B),
    (a, b) => line(A, b, A, a),
  ];
  return lines[i](m - from, m + to);
};
[0, 1, 2, 3].forEach((i) => {
  parts[`m${i}`] = { d: mid(i, 3, 3), dashed: { d: mid(i, 1.5, 1.5) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'stroke-dash',
  title: 'Stroke Dash',
  category: 'creative',
  tier: 'paid',
  tags: ['dash', 'dashed', 'stroke', 'style'],
  states: ['solid', 'dashed'],
  duration: 480,
  parts,
  timing: Object.fromEntries(Object.keys(parts).map((k, n) => [k, { delay: (n % 4) * 0.06, span: 0.82, ease: 'out' }])),
}));
