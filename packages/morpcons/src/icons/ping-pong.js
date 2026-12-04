/** @mc-source  Table Tennis: idle ↔ rally — the paddle swings forward and the ball arcs over, leaving a dashed trail. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polygon } from '../shapes.js';

// grip: 3.5 x 6.5 slab centred on the 45° axis below the head
const GRIP = (() => {
  const [cx, cy, c, s] = [4.9, 17.1, Math.SQRT1_2, Math.SQRT1_2];
  return polygon(...[[-1.75, -3.25], [1.75, -3.25], [1.75, 3.25], [-1.75, 3.25]].map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]));
})();
// paddle tilted 45°, handle down-left: head at (11.5, 10.5), grip as a short wide rounded rect
const PIVOT = [6, 18];
const swing = (rotate) => ({ origin: PIVOT, rotate });
const PADDLE = ['head', 'grip'];

export default registerMorpCon(defineMorpCon({
  name: 'ping-pong',
  title: 'Table Tennis',
  category: 'fitness',
  tier: 'paid',
  tags: ['ping-pong', 'table', 'tennis', 'paddle', 'game'],
  states: ['idle', 'rally'],
  duration: 560,
  parts: {
    head: { d: circle(11.5, 10.5, 5.5), ...swing(0), rally: { rotate: -28 } },
    grip: { d: GRIP, ...swing(0), rally: { rotate: -28 } },
    ball: { d: circle(19.5, 4.5, 1.3), fill: 1, rally: { d: circle(20, 13, 1.3) } },
    trail: { d: 'M 17.2 6.5 L 18 7.7 M 19.3 9 L 19.7 10', draw: 0, rally: { draw: 1 } },
  },
  loops: {
    rally: (t) => ({
      ball: { y: -3 * Math.abs(Math.sin(t / 260)) },
      trail: { opacity: 0.6 + 0.4 * Math.abs(Math.sin(t / 260)) },
    }),
  },
  transitions: {
    'idle>rally': {
      ...Object.fromEntries(PADDLE.map((k) => [k, { span: 0.6, ease: 'outBack' }])),
      ball: { delay: 0.2, span: 0.8, ease: 'out' },
      trail: { delay: 0.45, span: 0.5, ease: 'out' },
    },
    'rally>idle': {
      trail: { span: 0.3 },
      ball: { span: 0.7, ease: 'inOut' },
      ...Object.fromEntries(PADDLE.map((k) => [k, { delay: 0.2, span: 0.8, ease: 'outBack' }])),
    },
  },
}));
