/** @mc-source  Reverse: forward ↔ reversed — the arrow spins half a turn about its middle, a short curved trail flashing along the path of its head. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, poly } from '../shapes.js';

const R = 10;

export default registerMorpCon(defineMorpCon({
  name: 'reverse',
  title: 'Reverse',
  category: 'pointers',
  tier: 'paid',
  tags: ['reverse', 'flip', 'turn around', 'backward', 'invert', 'direction'],
  states: ['forward', 'reversed'],
  duration: 560,
  parts: {
    shaft: { d: line(4, 12, 20, 12), reversed: { rotate: 180 } },
    head: { d: poly([14, 6], [20, 12], [14, 18]), reversed: { rotate: 180 } },
    // the engine always turns clockwise here: the head sweeps the bottom going forward → reversed, the top coming back
    trailLow: { d: arc(12, 12, R, -60, -10), opacity: 0, reversed: { d: arc(12, 12, R, 120, 170) } },
    trailHigh: { d: arc(12, 12, R, 300, 350), opacity: 0, reversed: { d: arc(12, 12, R, 120, 170) } },
  },
  timing: { shaft: { ease: 'inOut' }, head: { ease: 'inOut' } },
  transitions: {
    'forward>reversed': { trailLow: { flash: 0.8, ease: 'inOut' } },
    'reversed>forward': { trailHigh: { flash: 0.8, ease: 'inOut' } },
  },
}));
