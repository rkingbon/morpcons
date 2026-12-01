/** @mc-source  Barn: closed ↔ open — the big cross-braced double doors swing outward on their hinges. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

// Left leaf corners: hinge top, free top, free bottom, hinge bottom. Open = swung toward the viewer, foreshortened.
const L_CLOSED = [[7, 12], [12, 12], [12, 21], [7, 21]];
const L_OPEN = [[7, 12], [5.4, 11.2], [5.4, 21.8], [7, 21]];
const mirror = (pts) => pts.map(([x, y]) => [24 - x, y]);
const leaf = (p) => polygon(...p);
const braceA = (p) => line(p[3][0], p[3][1], p[1][0], p[1][1]);

const parts = {};
for (const [side, closed, open] of [['L', L_CLOSED, L_OPEN], ['R', mirror(L_CLOSED), mirror(L_OPEN)]]) {
  parts[`leaf${side}`] = { d: leaf(closed), open: { d: leaf(open) } };
  parts[`a${side}`] = { d: braceA(closed), open: { d: braceA(open) } };
}

export default registerMorpCon(defineMorpCon({
  name: 'barn',
  title: 'Barn',
  category: 'architecture',
  tier: 'paid',
  tags: ['barn', 'farm', 'agriculture', 'storage', 'ranch'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    barn: { d: 'M 3 21 L 3 10 L 6.5 5.5 L 12 3 L 17.5 5.5 L 21 10 L 21 21 Z' },
    loft: { d: line(10.5, 7.5, 13.5, 7.5) },
    doorway: { d: 'M 7 21 L 7 12 L 17 12 L 17 21' },
    ...parts,
  },
  timing: Object.fromEntries(Object.keys(parts).map((k) => [k, { ease: 'inOut' }])),
}));
