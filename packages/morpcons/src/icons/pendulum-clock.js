/** @mc-source  Pendulum Clock: still ↔ swinging — the pendulum swings side to side in the tall case under the clock face, ticking back and forth. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const P = [12, 12.5];
const C = [12, 7.4];

export default registerMorpCon(defineMorpCon({
  name: 'pendulum-clock',
  title: 'Pendulum Clock',
  category: 'time',
  tier: 'paid',
  tags: ['pendulum', 'grandfather clock', 'tick tock', 'antique', 'time'],
  states: ['still', 'swinging'],
  duration: 560,
  parts: {
    case: { d: 'M 6 21.5 L 6 5 C 6 3.3 8.7 2 12 2 C 15.3 2 18 3.3 18 5 L 18 21.5 Z' },
    face: { d: circle(C[0], C[1], 3) },
    hands: { d: 'M 12 5.6 L 12 7.4 L 13.3 8.2', origin: C },
    shelf: { d: line(6, 12.5, 18, 12.5) },
    rod: { d: line(12, 12.5, 12, 15.4), origin: P, swinging: { rotate: 18 } },
    bob: { d: circle(12, 16.9, 1.5), fill: 1, origin: P, swinging: { rotate: 18 } },
  },
  loops: {
    swinging: (t) => {
      const r = 18 * (Math.cos(t / 280) - 1);
      return { rod: { rotate: r }, bob: { rotate: r } };
    },
  },
  timing: { rod: { ease: 'outBack' }, bob: { ease: 'outBack' } },
}));
