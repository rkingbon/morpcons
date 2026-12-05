/** @mc-source  This Side Up: tipped ↔ upright — the tilted box swings upright with a spring and its two up arrows pulse. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const tilt = (d, extra = {}) => ({ d, rotate: -22, upright: { rotate: 0 }, ...extra });

export default registerMorpCon(defineMorpCon({
  name: 'this-side-up',
  title: 'This Side Up',
  category: 'shipping',
  tier: 'paid',
  tags: ['this side up', 'orientation', 'handling', 'arrows', 'upright'],
  states: ['tipped', 'upright'],
  duration: 640,
  parts: {
    box: tilt(rect(4.5, 4.5, 15, 15, 2)),
    shaftL: tilt(line(9, 14.5, 9, 9)),
    headL: tilt(poly([7.25, 10.75], [9, 9], [10.75, 10.75])),
    shaftR: tilt(line(15, 14.5, 15, 9)),
    headR: tilt(poly([13.25, 10.75], [15, 9], [16.75, 10.75])),
    base: tilt(line(7.5, 16, 16.5, 16)),
  },
  timing: Object.fromEntries(['box', 'shaftL', 'headL', 'shaftR', 'headR', 'base'].map((k) => [k, { ease: 'spring' }])),
  transitions: {
    'tipped>upright': {
      box: { ease: 'spring' }, base: { ease: 'spring' },
      shaftL: { ease: 'spring', hop: 1 }, headL: { ease: 'spring', hop: 1 },
      shaftR: { ease: 'spring', hop: 1 }, headR: { ease: 'spring', hop: 1 },
    },
    'upright>tipped': Object.fromEntries(['box', 'shaftL', 'headL', 'shaftR', 'headR', 'base'].map((k) => [k, { ease: 'outBack' }])),
  },
}));
