/** @mc-source  Component: main ↔ instance — each of the four diamonds spins a quarter turn in place and empties from solid to outline. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

const diamond = (cx, cy, r = 3) => polygon([cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]);
const C = [[12, 6], [18, 12], [12, 18], [6, 12]];
const parts = {};
C.forEach(([x, y], i) => {
  parts[`d${i}`] = { d: diamond(x, y), fill: 1, origin: [x, y], instance: { fill: 0, rotate: 90 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'component',
  title: 'Component',
  category: 'creative',
  tier: 'paid',
  tags: ['component', 'instance', 'symbol', 'design', 'system'],
  states: ['main', 'instance'],
  duration: 600,
  parts,
  timing: Object.fromEntries(Object.keys(parts).map((k, i) => [k, { delay: i * 0.06, span: 0.82, ease: 'outBack' }])),
}));
