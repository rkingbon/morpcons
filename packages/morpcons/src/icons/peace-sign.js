/** @mc-source  Peace Sign: idle ↔ peace — from a fist, the index and middle fingers rise and spread into a V. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const HW = 1.7;
// a finger from base b along angle a (deg) of length L, open at its base; closed for the mask
const finger = ([bx, by], a, L, closed) => {
  const r = (a * Math.PI) / 180, ux = Math.cos(r), uy = Math.sin(r), nx = -uy, ny = ux;
  const p = (s, t) => `${(bx + nx * s + ux * t).toFixed(3)} ${(by + ny * s + uy * t).toFixed(3)}`;
  return `M ${p(HW, 0)} L ${p(HW, L)} A ${HW} ${HW} 0 0 0 ${p(-HW, L)} L ${p(-HW, 0)}${closed ? ' Z' : ''}`;
};
const I = [9.4, 13.6], M = [12.9, 13.6];
const both = (ia, ma, L, c) => `${finger(I, ia, L, c)} ${finger(M, ma, L, c)}`;
const FIST = [-90, -90, 1.8], V = [-107, -73, 8.6];

export default registerMorpCon(defineMorpCon({
  name: 'peace-sign',
  title: 'Peace Sign',
  category: 'community',
  tier: 'paid',
  tags: ['peace', 'victory', 'v sign', 'gesture', 'chill', 'hand'],
  states: ['idle', 'peace'],
  duration: 680,
  parts: {
    m: { role: 'mask', d: both(...FIST, true), fill: 1, maskWidth: 2, peace: { d: both(...V, true) } },
    palm: { d: rect(6, 12, 12, 9.6, 3.6), mask: 'm' },
    thumb: { d: 'M 6 16.6 C 8 15.6 10.6 16 12.2 17.8' },
    fingers: { d: both(...FIST, false), peace: { d: both(...V, false) } },
  },
  timing: { m: { ease: 'outBack' }, fingers: { ease: 'outBack' } },
  transitions: { 'peace>idle': { m: { ease: 'inOut' }, fingers: { ease: 'inOut' } } },
}));
