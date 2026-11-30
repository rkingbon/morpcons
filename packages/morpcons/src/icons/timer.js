/** @mc-source  Timer: idle → running → done — the sweep hand spins, then turns into a check and the watch hops. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'timer',
  title: 'Timer',
  category: 'time',
  tier: 'paid',
  tags: ['timer', 'stopwatch', 'countdown', 'time', 'running', 'done', 'duration', 'lap'],
  states: ['idle', 'running', 'done'],
  revert: { done: 1800 },
  duration: 500,
  parts: {
    face: { d: circle(12, 14, 8), origin: [12, 22] },
    button: { d: line(10, 2.5, 14, 2.5), origin: [12, 22] },
    hand: { d: line(12, 14, 12, 9.5), origin: [12, 14], rotate: 45, running: { rotate: 0 }, done: { rotate: 0, draw: 0 } },
    check: { d: poly([8.6, 14.2], [11, 16.6], [15.6, 11.8]), draw: 0, done: { draw: 1 } },
  },
  loops: { running: (t) => ({ hand: { rotate: t * 0.36 } }) },
  transitions: {
    'idle>running': { button: { delay: 0, span: 0.4, hop: -1.2 }, hand: { ease: 'outBack' } },
    'running>done': {
      hand: { span: 0.35 },
      check: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.15 },
      face: { delay: 0.3, span: 0.6, hop: 1.5 },
      button: { delay: 0.3, span: 0.6, hop: 1.5 },
    },
    'done>idle': { check: { span: 0.4 }, hand: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
}));
