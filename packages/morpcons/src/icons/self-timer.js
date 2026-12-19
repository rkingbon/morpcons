/** @mc-source  Self Timer: off ↔ counting — the hand sweeps around the dial, eating the countdown ring down to its last stretch. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const C = [12, 12];
// Counter-clockwise from 12 o'clock, so trimming `draw` eats the ring from the hand's side.
const RING = 'M 12 3 A 9 9 0 0 0 12 21 A 9 9 0 0 0 12 3';

export default registerMorpCon(defineMorpCon({
  name: 'self-timer',
  title: 'Self Timer',
  category: 'camera',
  tier: 'free',
  tags: ['self', 'timer', 'countdown', 'delay'],
  states: ['off', 'counting'],
  duration: 900,
  parts: {
    track: { d: circle(12, 12, 9), opacity: 0, counting: { opacity: 0.3 } },
    ring: { d: RING, counting: { draw: 0.3 } },
    hand: { d: line(12, 12, 12, 6.5), origin: C, counting: { rotate: 252 } },
    hub: { d: circle(12, 12, 0.9), fill: 1 },
  },
  timing: { ring: { ease: 'inOut' }, hand: { ease: 'inOut' }, track: { span: 0.3 } },
}));
