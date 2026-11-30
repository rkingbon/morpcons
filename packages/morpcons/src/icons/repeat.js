/** @mc-source  Repeat: off → all → one — the loop spins up to full strength, then a small "1" pops in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const dim = { opacity: 0.4, rotate: -180 };

export default registerMorpCon(defineMorpCon({
  name: 'repeat',
  title: 'Repeat',
  category: 'audio-video',
  tier: 'paid',
  tags: ['repeat', 'loop', 'repeat one', 'repeat all', 'playlist', 'music', 'cycle', 'off'],
  states: ['off', 'all', 'one'],
  duration: 560,
  parts: {
    top: { d: 'M 3 11 L 3 10 A 4 4 0 0 1 7 6 L 20.5 6', off: dim },
    topHead: { d: poly([17.5, 3], [20.5, 6], [17.5, 9]), off: dim },
    bottom: { d: 'M 21 13 L 21 14 A 4 4 0 0 1 17 18 L 3.5 18', off: dim },
    bottomHead: { d: poly([6.5, 21], [3.5, 18], [6.5, 15]), off: dim },
    one: { d: poly([10.8, 10.8], [12, 10], [12, 14.2]), draw: 0, origin: [12, 12], one: { draw: 1 } },
  },
  timing: {
    top: { ease: 'outBack' },
    topHead: { ease: 'outBack' },
    bottom: { ease: 'outBack' },
    bottomHead: { ease: 'outBack' },
  },
  transitions: {
    'all>one': { one: { ease: 'out', pop: 0.35 } },
    'one>off': { one: { span: 0.35 } },
  },
}));
