/** @mc-source  Enter: idle ↔ pressed — the return arrow presses in (the riser shortens, the head thrusts left) and springs back. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

// down, round the corner, then left
const body = (top, end) => `M 20 ${top} L 20 11 C 20 13.2 18.2 15 16 15 L ${end} 15`;

export default registerMorpCon(defineMorpCon({
  name: 'enter',
  title: 'Enter',
  category: 'pointers',
  tier: 'free',
  tags: ['enter', 'return', 'submit', 'keyboard', 'confirm', 'new line'],
  states: ['idle', 'pressed'],
  revert: { pressed: 700 },
  duration: 380,
  parts: {
    body: { d: body(4, 4.5), pressed: { d: body(7, 3) } },
    head: { d: poly([9.5, 10], [4.5, 15], [9.5, 20]), pressed: { d: poly([7.5, 10.5], [3, 15], [7.5, 19.5]) } },
  },
  transitions: {
    'idle>pressed': { body: { ease: 'out' }, head: { ease: 'out' } },
    'pressed>idle': { duration: 600, body: { ease: 'spring' }, head: { ease: 'spring' } },
  },
}));
