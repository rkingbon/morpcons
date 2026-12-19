/** @mc-source  Keyhole: covered ↔ uncovered — the swing cover over the keyhole pivots aside to reveal the slot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, rect } from '../shapes.js';

const P = [12, 6];
const COVER = blob([[12, 5, 0.5], [14.6, 9.5], [14.8, 13], [12, 16.2], [9.2, 13], [9.4, 9.5]]);
const swing = { origin: P, uncovered: { rotate: 60 } };

export default registerMorpCon(defineMorpCon({
  name: 'keyhole',
  title: 'Keyhole',
  category: 'privacy',
  tier: 'paid',
  tags: ['keyhole', 'lock', 'peek', 'door', 'access', 'escutcheon'],
  states: ['covered', 'uncovered'],
  duration: 700,
  parts: {
    m: { role: 'mask', d: COVER, fill: 1, maskWidth: 2.4, ...swing },
    plate: { d: rect(4.5, 2, 15, 20, 5), mask: 'm' },
    slot: { d: 'M 10.9 12.2 A 2 2 0 1 1 13.1 12.2 L 13.6 15.5 L 10.4 15.5 Z', mask: 'm' },
    cover: { d: COVER, ...swing },
    pin: { d: circle(P[0], P[1], 0.6) },
  },
  timing: {
    m: { span: 0.8, ease: 'outBack' },
    cover: { span: 0.8, ease: 'outBack' },
  },
}));
