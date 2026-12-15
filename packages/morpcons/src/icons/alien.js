/** @mc-source  Alien: idle → moving — the arms swing up and the legs step back and forth in a two-frame shuffle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const body = 'M 5.5 15 L 5.5 11.5 C 5.5 7.5 8.4 5.5 12 5.5 C 15.6 5.5 18.5 7.5 18.5 11.5 L 18.5 15 Z';
const legs = { g0: [8, 7], g1: [12, 12], g2: [16, 17] };

export default registerMorpCon(defineMorpCon({
  name: 'alien',
  title: 'Alien',
  category: 'games',
  tier: 'paid',
  tags: ['alien', 'invader', 'pixel', 'retro'],
  states: ['idle', 'moving'],
  duration: 480,
  parts: {
    body: { d: body },
    antL: { d: line(9.5, 5.8, 8, 3) },
    antR: { d: line(14.5, 5.8, 16, 3) },
    eyeL: { d: circle(9.5, 10.5, 1.1), fill: 1 },
    eyeR: { d: circle(14.5, 10.5, 1.1), fill: 1 },
    armL: { d: line(5.5, 12.5, 2.5, 15.5), moving: { d: line(5.5, 11.5, 2.5, 8.5) } },
    armR: { d: line(18.5, 12.5, 21.5, 15.5), moving: { d: line(18.5, 11.5, 21.5, 8.5) } },
    ...Object.fromEntries(Object.entries(legs).map(([k, [x0, x1]]) => [k, { d: line(x0, 15, x1, 20), origin: [x0, 15] }])),
  },
  loops: {
    moving: (t) => {
      const s = Math.sin(t / 150) > 0 ? 1 : -1;
      return { g0: { rotate: 14 * s }, g1: { rotate: -10 * s }, g2: { rotate: 14 * s }, armL: { rotate: 0 }, armR: { rotate: 0 } };
    },
  },
  transitions: {
    'idle>moving': { armL: { span: 0.6, ease: 'outBack' }, armR: { span: 0.6, ease: 'outBack' }, body: { span: 0.4, hop: 1 } },
    'moving>idle': { armL: { span: 0.6 }, armR: { span: 0.6 } },
  },
}));
