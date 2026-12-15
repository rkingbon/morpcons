/** @mc-source  Step Up: idle → climbing — the low staircase arrow pulls itself up into tall steps. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const stairs = (base, rise) =>
  poly([3, base], [8, base], [8, base - rise], [13, base - rise], [13, base - 2 * rise], [18, base - 2 * rise], [18, base - 2 * rise - 6]);
const tip = (y) => poly([15, y + 3], [18, y], [21, y + 3]);

export default registerMorpCon(defineMorpCon({
  name: 'step-up',
  title: 'Step Up',
  category: 'pointers',
  tier: 'paid',
  tags: ['step up', 'progress', 'growth', 'climb', 'stairs', 'improve'],
  states: ['idle', 'climbing'],
  duration: 560,
  parts: {
    stairs: { d: stairs(18, 3), climbing: { d: stairs(20.5, 5) } },
    head: { d: tip(6), climbing: { d: tip(4.5) } },
  },
  transitions: {
    'idle>climbing': { stairs: { ease: 'outBack' }, head: { ease: 'outBack', hop: 1.5 } },
    'climbing>idle': { stairs: { ease: 'inOut' }, head: { ease: 'inOut' } },
  },
}));
