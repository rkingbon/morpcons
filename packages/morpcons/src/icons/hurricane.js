/** @mc-source  Hurricane: calm ↔ spinning — the two spiral arms stretch out from the eye as the whole storm whirls half a turn and keeps turning. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const flip = (pts) => pts.map(([x, y]) => [24 - x, 24 - y]);
const armCalm = [[8.5, 12], [9, 8.4], [12, 6.2], [15.5, 6]];
const armSpin = [[8.5, 12], [8.6, 6.8], [12.5, 3.6], [18, 3.4]];
const open = { closed: false };

export default registerMorpCon(defineMorpCon({
  name: 'hurricane',
  title: 'Hurricane',
  category: 'sky',
  tier: 'paid',
  tags: ['hurricane', 'cyclone', 'typhoon', 'storm', 'spiral'],
  states: ['calm', 'spinning'],
  duration: 650,
  parts: {
    eye: { d: circle(12, 12, 3.5) },
    a: { d: blob(armCalm, open), spinning: { d: blob(armSpin, open), rotate: -180 } },
    b: { d: blob(flip(armCalm), open), spinning: { d: blob(flip(armSpin), open), rotate: -180 } },
  },
  timing: { a: { ease: 'inOut' }, b: { ease: 'inOut' } },
  loops: { spinning: (t) => ({ a: { rotate: -t * 0.25 }, b: { rotate: -t * 0.25 } }) },
}));
