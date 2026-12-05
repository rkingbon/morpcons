/** @mc-source  Sailboat: calm ↔ sailing — the slack sail fills into a curve and the boat heels over on a rolling wave. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const O = [12, 17];
const wave = (h) => blob([[2.5, 21], [6.5, 21 - h], [10.5, 21], [14.5, 21 - h], [18.5, 21], [21.5, 21 - h * 0.6]], { closed: false });
const heel = { sailing: { rotate: -8 } };

export default registerMorpCon(defineMorpCon({
  name: 'sailboat',
  title: 'Sailboat',
  category: 'vehicles',
  tier: 'paid',
  tags: ['sailboat', 'sail', 'yacht', 'boat', 'sea'],
  states: ['calm', 'sailing'],
  duration: 620,
  parts: {
    hull: { d: blob([[3.5, 15.5, 0], [20.5, 15.5, 0], [17.5, 18.5, 0.4], [6.5, 18.5, 0.4]]), origin: O, ...heel },
    mast: { d: line(12, 2.5, 12, 15.5), origin: O, ...heel },
    // Main sail: the slack leech is a straight edge; sailing pushes its middle point out into a belly.
    sail: {
      d: blob([[12, 3, 0], [12, 12.5, 0], [5, 12.5, 0], [8.5, 7.75, 1]]),
      origin: O,
      sailing: { d: blob([[12, 3, 0], [12, 12.5, 0], [5, 12.5, 0], [6.2, 6.8, 1]]), rotate: -8 },
    },
    jib: {
      d: blob([[14.5, 5, 0], [18, 12.5, 0], [14.5, 12.5, 0]]),
      origin: O,
      sailing: { d: blob([[14.5, 5, 0], [19, 12.5, 0], [14.5, 12.5, 0]]), rotate: -8 },
    },
    wave: { d: wave(0), sailing: { d: wave(1.4) } },
  },
  transitions: {
    'calm>sailing': {
      sail: { ease: 'outBack' }, jib: { ease: 'outBack', delay: 0.1, span: 0.9 },
      hull: { ease: 'outBack' }, mast: { ease: 'outBack' }, wave: { ease: 'out' },
    },
    'sailing>calm': { sail: { ease: 'inOut' }, jib: { ease: 'inOut' } },
  },
  loops: {
    sailing: (t) => {
      const r = { rotate: 2 * Math.sin(t / 400), y: 0.4 * Math.sin(t / 400 + 1) };
      return { hull: r, mast: r, sail: r, jib: r, wave: { x: 0.5 * Math.sin(t / 400) } };
    },
  },
}));
