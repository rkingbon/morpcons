/** @mc-source  Shortcut: idle → linked — the straight arrow in the tile bends into the curved shortcut arrow in its lower corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const curve = (a, c1, c2, b) => `M ${a.map(f).join(' ')} C ${[...c1, ...c2, ...b].map(f).join(' ')}`;

export default registerMorpCon(defineMorpCon({
  name: 'shortcut-arrow',
  title: 'Shortcut',
  category: 'pointers',
  tier: 'paid',
  tags: ['shortcut', 'alias', 'link', 'quick access', 'launch', 'overlay'],
  states: ['idle', 'linked'],
  duration: 520,
  parts: {
    tile: { d: rect(3, 3, 18, 18, 3) },
    stem: {
      d: curve([8, 16], [10.33, 13.67], [12.67, 11.33], [15, 9]),
      linked: { d: curve([8, 17], [8, 13], [10.5, 10.5], [15.5, 10.5]) },
    },
    head: {
      d: poly([10.5, 9], [15, 9], [15, 13.5]),
      linked: { d: poly([12.5, 7.5], [15.5, 10.5], [12.5, 13.5]) },
    },
  },
  transitions: {
    'idle>linked': { stem: { ease: 'outBack' }, head: { ease: 'outBack' } },
  },
}));
