/** @mc-source  Countdown: three → two → one → zero — the ring drains a third per step and the digit flips down to the next number. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, blob, resample } from '../shapes.js';

const N = 8;
const digit = (pts) => blob(resample(pts, N, false), { closed: false });
const L = 9.8, R = 14.2, T = 8.3, B = 15.7;
const THREE = digit([[L, T, 0], [R, T, 0], [11.7, 11.6, 0], [R, 13.5, 1], [12, B, 1], [L, 15, 0]]);
const TWO = digit([[L, 10.2, 1], [12, T, 1], [R, 10.3, 1], [L, B, 0], [R, B, 0]]);
const ONE = digit([[10.2, 10.2, 0], [12.3, T, 0], [12.3, B, 0]]);
const ZERO = blob([-90, -30, 30, 90, 150, 210, 270, 330].map((a) => {
  const r = (a * Math.PI) / 180;
  return [12 + 2.3 * Math.cos(r), 12 + 3.7 * Math.sin(r)];
}), { closed: false });

const flip = { delay: 0, span: 1, ease: 'outBack', hop: -1.2 };

export default registerMorpCon(defineMorpCon({
  name: 'countdown',
  title: 'Countdown',
  category: 'time',
  tier: 'free',
  tags: ['countdown', 'launch', 'count down', 'timer', 'start'],
  states: ['three', 'two', 'one', 'zero'],
  duration: 560,
  parts: {
    track: { d: arc(12, 12, 9, -90, 270), opacity: 0.3 },
    ring: { d: arc(12, 12, 9, -90, 270), two: { draw: 0.667 }, one: { draw: 0.333 }, zero: { draw: 0 } },
    num: { d: THREE, origin: [12, 12], two: { d: TWO }, one: { d: ONE }, zero: { d: ZERO } },
  },
  timing: { ring: { span: 0.7, ease: 'out' }, num: flip },
  transitions: { 'zero>three': { ring: { span: 0.8, ease: 'inOut' }, num: { span: 0.8, ease: 'inOut', hop: 0 } } },
}));
