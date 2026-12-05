/** @mc-source  Detour: planned ↔ rerouted — a closure bar drops onto the straight route and the line bends round it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, poly, rect } from '../shapes.js';

const open = (pts) => blob(pts, { closed: false });
const straight = open([[12, 21], [12, 19], [12, 17], [12, 14], [12, 11], [12, 9], [12, 4]]);
const around = open([[12, 21], [12.5, 19.5], [18.5, 18], [19.5, 14], [18.5, 10], [12.5, 8.5], [12, 4]]);

export default registerMorpCon(defineMorpCon({
  name: 'detour',
  title: 'Detour',
  category: 'maps',
  tier: 'paid',
  tags: ['detour', 'reroute', 'diversion', 'closure', 'route'],
  states: ['planned', 'rerouted'],
  duration: 600,
  parts: {
    block: { d: rect(7, 12.5, 8, 3, 1.5), origin: [11, 14], fill: 1, opacity: 0, scale: 0.3, rerouted: { opacity: 1, scale: 1 } },
    path: { d: straight, rerouted: { d: around } },
    head: { d: poly([8.5, 6.5], [12, 3], [15.5, 6.5]) },
  },
  transitions: {
    'planned>rerouted': { block: { span: 0.45, ease: 'outBack' }, path: { delay: 0.3, span: 0.7, ease: 'outBack' } },
    'rerouted>planned': { block: { span: 0.4 }, path: { delay: 0.2, span: 0.8 } },
  },
}));
