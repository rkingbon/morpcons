/** @mc-source  Egg → Cracked → Chick — the shell wobbles and cracks, then the egg's outline reshapes into a chick. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, circle, ellipsePts, poly } from '../shapes.js';

// Chick facing right: head top-right, round body, pointed tail on the left. 14 points, clockwise from the crown.
const chick = [
  [13.6, 4.2], [16.7, 5.6], [17.6, 8.4], [16.6, 10.9], [18.3, 13.4], [17.8, 17.2], [14.6, 19.8],
  [10.4, 20.3], [6.4, 19], [4.4, 15.9], [3.6, 11.6, 0.15], [6.6, 12.6], [9.6, 10.6], [10.2, 6.6],
];
// Egg: an oval that's narrower at the top, with the same 14 points, lined up with the chick.
const egg = align(
  ellipsePts(12, 12.6, 6.6, 8.6, 14).map(([x, y]) => [12 + (x - 12) * (y < 12.6 ? 0.88 : 1), y]),
  chick,
);

export default registerMorpCon(defineMorpCon({
  name: 'egg-chick',
  title: 'Egg to Chick',
  category: 'nature',
  tier: 'free',
  tags: ['egg', 'chick', 'hatch', 'bird', 'birth', 'new', 'launch', 'easter', 'spring'],
  states: ['egg', 'cracked', 'chick'],
  duration: 620,
  parts: {
    body: { d: blob(egg), chick: { d: blob(chick) } },
    crack: { d: poly([6.4, 12.4], [8.8, 10.6], [10.6, 13.2], [12.8, 10.8], [14.8, 13.2], [17.4, 11.4]), draw: 0, cracked: { draw: 1 }, chick: { draw: 1, opacity: 0 } },
    eye: { d: circle(14.2, 7.9, 0.9), fill: 1, scale: 0, origin: [14.2, 7.9], chick: { scale: 1 } },
    beak: { d: poly([17.4, 7.6], [20, 8.7], [17.4, 9.8]), draw: 0, chick: { draw: 1 } },
    wing: { d: blob([[7.8, 14.6], [10.6, 17.4], [14.2, 15.8]], { closed: false }), draw: 0, chick: { draw: 1 } },
  },
  transitions: {
    'egg>cracked': {
      body: { wiggle: 7 },
      crack: { delay: 0.25, span: 0.6, ease: 'out' },
    },
    'cracked>chick': {
      crack: { span: 0.3 },
      body: { delay: 0.15, span: 0.7, ease: 'spring', hop: 2 },
      eye: { delay: 0.6, span: 0.4, ease: 'outBack' },
      beak: { delay: 0.55, span: 0.4 },
      wing: { delay: 0.65, span: 0.35 },
    },
    'chick>egg': {
      eye: { span: 0.25 },
      beak: { span: 0.25 },
      wing: { span: 0.25 },
      crack: { span: 0.2 },
      body: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
    'egg>chick': {
      crack: { span: 0.3 },
      body: { delay: 0.1, span: 0.7, ease: 'spring' },
      eye: { delay: 0.6, span: 0.4, ease: 'outBack' },
      beak: { delay: 0.55, span: 0.4 },
      wing: { delay: 0.65, span: 0.35 },
    },
  },
}));
