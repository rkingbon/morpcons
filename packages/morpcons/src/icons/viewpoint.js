/** @mc-source  Viewpoint: idle ↔ scenic — the corner brackets close in to frame the mountain view and the sun lights up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const L = 3.5;
const corner = (x, y, dx, dy) => poly([x + dx * L, y], [x, y], [x, y + dy * L]);
const frame = (a, b) => ({
  tl: corner(a, a, 1, 1), tr: corner(b, a, -1, 1), br: corner(b, b, -1, -1), bl: corner(a, b, 1, -1),
});
const wide = frame(3, 21);
const tight = frame(4.5, 19.5);
const CORNERS = ['tl', 'tr', 'br', 'bl'];
const each = (tm) => Object.fromEntries(CORNERS.map((k) => [k, tm]));

export default registerMorpCon(defineMorpCon({
  name: 'viewpoint',
  title: 'Viewpoint',
  category: 'trips',
  tier: 'paid',
  tags: ['viewpoint', 'scenic', 'lookout', 'vista', 'photo'],
  states: ['idle', 'scenic'],
  duration: 520,
  parts: {
    ...Object.fromEntries(CORNERS.map((k) => [k, { d: wide[k], scenic: { d: tight[k] } }])),
    mountain: { d: poly([7, 16.5], [10.5, 11], [13, 14.5], [14.8, 12.3], [17, 16.5]) },
    sun: { d: circle(15.5, 8, 1.3), origin: [15.5, 8], scenic: { fill: 1 } },
  },
  transitions: {
    'idle>scenic': { ...each({ span: 0.6, ease: 'outBack' }), sun: { delay: 0.45, span: 0.55, pop: 0.35 } },
    'scenic>idle': { sun: { span: 0.4 }, ...each({ delay: 0.1, span: 0.6, ease: 'out' }) },
  },
}));
