/** @mc-source  Swap: idle ↔ swapped — the two opposed arrows slide past each other (meeting as a two-way arrow mid-way) and trade rows. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'swap',
  title: 'Swap',
  category: 'pointers',
  tier: 'free',
  tags: ['swap', 'switch', 'exchange', 'reverse', 'toggle', 'trade'],
  states: ['idle', 'swapped'],
  duration: 520,
  parts: {
    // top row points right, bottom row points left; swapped they trade rows
    rShaft: { d: line(4, 7.5, 20, 7.5), swapped: { y: 9 } },
    rHead: { d: poly([16, 3.5], [20, 7.5], [16, 11.5]), swapped: { y: 9 } },
    lShaft: { d: line(20, 16.5, 4, 16.5), swapped: { y: -9 } },
    lHead: { d: poly([8, 12.5], [4, 16.5], [8, 20.5]), swapped: { y: -9 } },
  },
  timing: {
    rShaft: { ease: 'inOut' }, rHead: { ease: 'inOut' },
    lShaft: { ease: 'inOut' }, lHead: { ease: 'inOut' },
  },
}));
