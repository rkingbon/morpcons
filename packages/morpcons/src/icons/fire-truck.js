/** @mc-source  Fire Truck: idle ↔ extended — the roof ladder pivots up from its rear mount and telescopes out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const body =
  'M 19 18 L 20.5 18 C 21.1 18 21.5 17.6 21.5 17 L 21.5 12.5 L 19.6 9 C 19.4 8.7 19 8.5 18.6 8.5 L 15.5 8.5 ' +
  'L 15.5 11 L 3.5 11 C 2.9 11 2.5 11.4 2.5 12 L 2.5 17 C 2.5 17.6 2.9 18 3.5 18 L 5 18';
// Ladder drawn along +x from pivot (4.5, 8.5): two rails 2.6 apart with two rungs, length L.
const ladder = (L) =>
  `M 4.5 8.5 L ${4.5 + L} 8.5 M 4.5 5.9 L ${4.5 + L} 5.9 M ${4.5 + L * 0.4} 8.5 L ${4.5 + L * 0.4} 5.9 M ${4.5 + L * 0.8} 8.5 L ${4.5 + L * 0.8} 5.9`;

export default registerMorpCon(defineMorpCon({
  name: 'fire-truck',
  title: 'Fire Truck',
  category: 'vehicles',
  tier: 'paid',
  tags: ['fire', 'truck', 'engine', 'ladder', 'emergency'],
  states: ['idle', 'extended'],
  duration: 640,
  parts: {
    body: { d: body },
    sill: { d: line(9, 18, 15, 18) },
    rear: { d: circle(7, 18, 2) },
    front: { d: circle(17, 18, 2) },
    mount: { d: line(4.5, 8.5, 4.5, 11) },
    ladder: { d: ladder(9), origin: [4.5, 8.5], extended: { d: ladder(13), rotate: -38 } },
  },
  transitions: {
    'idle>extended': { ladder: { ease: 'outBack' } },
    'extended>idle': { ladder: { ease: 'inOut' } },
  },
}));
