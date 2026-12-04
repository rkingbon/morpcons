/** @mc-source  Tennis: idle ↔ serving — the racket swings up through the ball and the ball zips away to the corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const PIVOT = [12, 20.5];
const RACKET = ['head', 'handle', 'strV', 'strH'];
const BALL = [17.5, 11];
const AWAY = [19.5, 4.5];

const swing = (rotate) => ({ origin: PIVOT, rotate });

export default registerMorpCon(defineMorpCon({
  name: 'tennis',
  title: 'Tennis',
  category: 'fitness',
  tier: 'paid',
  tags: ['tennis', 'racket', 'ball', 'court', 'serve'],
  states: ['idle', 'serving'],
  duration: 560,
  parts: {
    head: { d: 'M 8 8.5 A 4 5 0 0 1 16 8.5 A 4 5 0 0 1 8 8.5', ...swing(-22), serving: { rotate: 14 } },
    handle: { d: line(12, 13.5, 12, 20.5), ...swing(-22), serving: { rotate: 14 } },
    strV: { d: line(12, 5.5, 12, 11.5), ...swing(-22), serving: { rotate: 14 } },
    strH: { d: line(10, 8.5, 14, 8.5), ...swing(-22), serving: { rotate: 14 } },
    ball: { d: circle(...BALL, 2), serving: { d: circle(...AWAY, 1.5) } },
    zip: { d: line(14.5, 11, 16.5, 7.5), draw: 0, serving: { draw: 1 } },
  },
  transitions: {
    'idle>serving': {
      ...Object.fromEntries(RACKET.map((k) => [k, { span: 0.55, ease: 'in' }])),
      ball: { delay: 0.4, span: 0.6, ease: 'out' },
      zip: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'serving>idle': {
      zip: { span: 0.3 },
      ball: { span: 0.6, ease: 'inOut' },
      ...Object.fromEntries(RACKET.map((k) => [k, { delay: 0.2, span: 0.8, ease: 'inOut' }])),
    },
  },
}));
