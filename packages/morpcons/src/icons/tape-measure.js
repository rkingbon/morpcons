/** @mc-source  Tape Measure: retracted ↔ extended — the case slides back and its hub spins as the tape pulls out to a hooked end. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, poly, rect } from '../shapes.js';

const TY = 16.5; // tape height, along the bottom of the case
const BACK = -2.5; // the case slides left as the tape pulls out
const hook = (x, dx = 0) => poly([15.5 + dx, TY], [x, TY], [x, 19.5]);

export default registerMorpCon(defineMorpCon({
  name: 'tape-measure',
  title: 'Tape Measure',
  category: 'workshop',
  tier: 'free',
  tags: ['tape', 'measure', 'length', 'measure'],
  states: ['retracted', 'extended'],
  duration: 560,
  parts: {
    case: { d: rect(5.5, 5.5, 12, 12, 3.5), extended: { x: BACK } },
    // an open ring so the spin is visible
    hub: { d: arc(11.5, 11.5, 2.5, -60, 230), origin: [11.5, 11.5], extended: { x: BACK, rotate: -170 } },
    tape: { d: hook(19.5), extended: { d: hook(21, BACK) } },
  },
  transitions: {
    'retracted>extended': { tape: { ease: 'outBack' }, hub: { ease: 'out' }, case: { ease: 'out' } },
    'extended>retracted': { tape: { ease: 'in', span: 0.7 }, hub: { ease: 'in', span: 0.7 }, case: { ease: 'in', span: 0.7 } },
  },
}));
