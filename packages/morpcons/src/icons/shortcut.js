/** @mc-source  Shortcut: long ↔ short — the curved path straightens into a direct line. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const S = [6.4, 17.6];
const E = [18, 5];
// Open arrowhead at E, pointing away from the control point `from`.
const head = (from, size = 3.2) => {
  const dx = E[0] - from[0], dy = E[1] - from[1];
  const l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
  const bx = E[0] - ux * size, by = E[1] - uy * size;
  const w = size * 0.85;
  return poly([bx - uy * w, by + ux * w], E, [bx + uy * w, by - ux * w]);
};
const curve = (c1, c2) => `M ${S[0]} ${S[1]} C ${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${E[0]} ${E[1]}`;
const LONG = [[1.5, 6], [21.5, 18]];
const SHORT = [[10.3, 13.4], [14.1, 9.2]];

export default registerMorpCon(defineMorpCon({
  name: 'shortcut',
  title: 'Shortcut',
  category: 'maps',
  tier: 'paid',
  tags: ['shortcut', 'faster', 'route', 'quick', 'path'],
  states: ['long', 'short'],
  duration: 560,
  parts: {
    start: { d: circle(5, 19, 2) },
    path: { d: curve(...LONG), short: { d: curve(...SHORT) } },
    head: { d: head(LONG[1]), short: { d: head(SHORT[1]) } },
  },
  transitions: {
    'long>short': { path: { ease: 'outBack' }, head: { ease: 'outBack' } },
    'short>long': { path: { ease: 'inOut' }, head: { ease: 'inOut' } },
  },
}));
