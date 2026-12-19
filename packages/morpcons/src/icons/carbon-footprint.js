/** @mc-source  Carbon Footprint: large ↔ small — the footprint shrinks and a leaf grows inside its heel. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const O = [12, 12];
const SOLE = blob([[12, 21], [9.2, 19.6], [8.4, 15.5], [9, 11.2], [11, 8.4], [14.6, 8.2], [16.2, 10.8], [15.6, 14.4], [15, 18], [14.4, 20.3]]);
const shrink = { origin: O, small: { scale: 0.82 } };
const toe = (x, y, r) => ({ d: circle(x, y, r), fill: 1, ...shrink });

export default registerMorpCon(defineMorpCon({
  name: 'carbon-footprint',
  title: 'Carbon Footprint',
  category: 'ecology',
  tier: 'free',
  tags: ['carbon', 'footprint', 'impact', 'climate', 'offset'],
  states: ['large', 'small'],
  duration: 650,
  parts: {
    sole: { d: SOLE, ...shrink },
    t0: toe(10.3, 4.6, 1.5),
    t1: toe(13.4, 3.9, 1.1),
    t2: toe(15.9, 4.9, 0.95),
    t3: toe(17.6, 6.9, 0.8),
    leaf: { d: 'M 10.4 18.1 C 10.4 15.8 11.6 14.7 13.8 14.5 C 13.8 16.9 12.6 18.1 10.4 18.1 Z', fill: 1, origin: [10.4, 18.1], scale: 0, opacity: 0, small: { scale: 1, opacity: 1 } },
  },
  timing: { leaf: { delay: 0.4, span: 0.6, ease: 'outBack' } },
  transitions: { 'small>large': { leaf: { delay: 0, span: 0.45 }, sole: { delay: 0.2, span: 0.8 }, t0: { delay: 0.2, span: 0.8 }, t1: { delay: 0.2, span: 0.8 }, t2: { delay: 0.2, span: 0.8 }, t3: { delay: 0.2, span: 0.8 } } },
}));
