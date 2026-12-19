/** @mc-source  Points: idle ↔ earned — the star coin spins a full turn and a small plus floats up from it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar, polygon } from '../shapes.js';

const C = [10.5, 13.5];
const STAR = polygon(...Array.from({ length: 10 }, (_, i) => polar(C[0], C[1], i % 2 ? 1.7 : 3.8, -90 + i * 36)));
const PL = [18.5, 5.5];
const PLUS = line(PL[0] - 2, PL[1], PL[0] + 2, PL[1]) + ' ' + line(PL[0], PL[1] - 2, PL[0], PL[1] + 2);

export default registerMorpCon(defineMorpCon({
  name: 'points',
  title: 'Points',
  category: 'community',
  tier: 'paid',
  tags: ['points', 'xp', 'karma', 'reward', 'score', 'earn'],
  states: ['idle', 'earned'],
  duration: 760,
  parts: {
    coin: { d: circle(C[0], C[1], 7.8), origin: C },
    star: { d: STAR, origin: C, earned: { rotate: 360, fill: 1 } },
    plus: { d: PLUS, origin: PL, opacity: 0, y: 4, scale: 0.5, earned: { opacity: 1, y: 0, scale: 1 } },
  },
  timing: {
    star: { span: 0.85, ease: 'outBack' },
    plus: { delay: 0.45, span: 0.55, ease: 'out' },
  },
  transitions: {
    'idle>earned': { coin: { span: 0.6, pop: 0.12 } },
    'earned>idle': { plus: { delay: 0, span: 0.4, ease: 'inOut' }, star: { delay: 0.1, span: 0.8, ease: 'inOut' } },
  },
}));
