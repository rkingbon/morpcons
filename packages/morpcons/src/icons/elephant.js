/** @mc-source  Elephant: idle ↔ trumpeting — the trunk curls up from hanging down while sound lines flash in beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

const T = (pts) => blob(pts, { closed: false });

// Side view facing right: domed head and back, four-legged body in one outline.
const body = blob([
  [9.6, 4.6], [13.4, 5.6], [15.4, 9], [15.2, 13.4], [15, 21, 0], [11.2, 21, 0], [11, 17.4, 0],
  [7, 17.4, 0], [6.8, 21, 0], [3, 21, 0], [2.2, 14], [3.2, 8], [6, 5],
]);

export default registerMorpCon(defineMorpCon({
  name: 'elephant',
  title: 'Elephant',
  category: 'creatures',
  tier: 'paid',
  tags: ['elephant', 'safari', 'zoo', 'trunk', 'animal'],
  states: ['idle', 'trumpeting'],
  duration: 560,
  parts: {
    body: { d: body },
    ear: { d: T([[11.4, 8], [8.4, 8.4], [8, 12.6], [10.8, 13.2]]) },
    eye: { d: circle(13.6, 8.6, 0.7), fill: 1 },
    trunk: {
      d: T([[15.2, 11.6], [18.2, 13.4], [18.8, 17], [17.2, 19.6]]),
      trumpeting: { d: T([[15.2, 11.6], [18.4, 11.4], [19.2, 7.8], [17.2, 5.6]]) },
    },
    soundA: { d: line(19.2, 3.6, 20.6, 2.4), opacity: 0, trumpeting: { opacity: 1 } },
    soundB: { d: line(20.8, 6.4, 22, 6), opacity: 0, trumpeting: { opacity: 1 } },
  },
  transitions: {
    'idle>trumpeting': {
      trunk: { span: 0.7, ease: 'outBack' },
      soundA: { delay: 0.6, span: 0.4, flash: 1 },
      soundB: { delay: 0.7, span: 0.3, flash: 1 },
    },
    'trumpeting>idle': {
      soundA: { span: 0.3 },
      soundB: { span: 0.3 },
      trunk: { delay: 0.15, span: 0.8, ease: 'inOut' },
    },
  },
  loops: {
    trumpeting: (t) => {
      const k = 0.7 + 0.3 * Math.sin(t / 140);
      return { soundA: { opacity: k }, soundB: { opacity: k } };
    },
  },
}));
