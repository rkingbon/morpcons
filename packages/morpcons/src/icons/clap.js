/** @mc-source  Clap: idle ↔ clapping — two side-on palms swing in from a V until they press together, and burst lines flash at the meeting point. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar } from '../shapes.js';

const f = (n) => Math.round(n * 100) / 100;
// Side-on mitten hand with the wrist at (wx, wy), thumb bump on the outer side; mirrored for the right hand.
const hand = (wx, wy, mx) => {
  const X = (x) => f(wx + (mx ? -x : x));
  const Y = (y) => f(wy + y);
  const sw = mx ? 0 : 1;
  return `M ${X(-2.6)} ${Y(0)} L ${X(-2.6)} ${Y(-5)} L ${X(-4.3)} ${Y(-7.4)} A 1.05 1.05 0 0 ${sw} ${X(-2.6)} ${Y(-8.6)} ` +
    `L ${X(-2.6)} ${Y(-10.4)} A 2.6 2.6 0 0 ${sw} ${X(2.6)} ${Y(-10.4)} L ${X(2.6)} ${Y(0)}`;
};
const C = [12, 6.2];
const rays = [-145, -90, -35].map((a) => line(...polar(...C, 2.2, a), ...polar(...C, 4, a))).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'clap',
  title: 'Clap',
  category: 'community',
  tier: 'free',
  tags: ['clap', 'applause', 'kudos', 'bravo', 'praise', 'cheer'],
  states: ['idle', 'clapping'],
  duration: 600,
  parts: {
    left: { d: hand(7, 21.5, false), origin: [7, 21.5], rotate: -12, clapping: { d: hand(9.6, 21.5, false), rotate: 14 } },
    right: { d: hand(17, 21.5, true), origin: [17, 21.5], rotate: 12, clapping: { d: hand(14.4, 21.5, true), rotate: 14 } },
    burst: { d: rays, origin: C, opacity: 0, scale: 0.5, clapping: { opacity: 1, scale: 1, x: 2.6 } },
  },
  timing: {
    left: { span: 0.55, ease: 'in' },
    right: { span: 0.55, ease: 'in' },
    burst: { delay: 0.5, span: 0.5, ease: 'outBack' },
  },
  transitions: {
    'clapping>idle': { burst: { delay: 0, span: 0.35 }, left: { delay: 0.2, span: 0.8, ease: 'out' }, right: { delay: 0.2, span: 0.8, ease: 'out' } },
  },
}));
