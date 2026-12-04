/** @mc-source  Squirrel: idle ↔ eating — the front paws lift an acorn to the mouth and the bushy tail flicks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

// Sitting side view facing left, clockwise from the ear tip. Same 13 points in both poses;
// only the paw point moves up to the mouth.
const sit = [
  [8.4, 3, 0], [10.2, 5.6], [10.8, 9], [12.6, 13.4], [13.4, 17.6], [12.6, 20.6, 0], [6.4, 20.6, 0],
  [7.6, 17], [8.6, 14.6, 0], [7.2, 11.4], [4.6, 9.6], [3.8, 7.6, 0], [6, 4.8],
];
const eat = [
  [8.4, 3, 0], [10.2, 5.6], [10.8, 9], [12.6, 13.4], [13.4, 17.6], [12.6, 20.6, 0], [6.4, 20.6, 0],
  [7.6, 17], [5.6, 13, 0], [6.8, 11.4], [4.6, 9.6], [3.8, 7.6, 0], [6, 4.8],
];
// Bushy tail rising behind the back and curling over at the top; clear of the body by ~2px.
const tail = [
  [15.2, 20.2], [19.4, 16.6], [20.8, 10.6], [19.8, 5], [16.6, 3], [14, 4.4], [15, 6.4], [17.2, 6.6],
  [17.8, 10.4], [16.4, 15.4],
];

export default registerMorpCon(defineMorpCon({
  name: 'squirrel',
  title: 'Squirrel',
  category: 'creatures',
  tier: 'paid',
  tags: ['squirrel', 'acorn', 'forest', 'rodent', 'autumn'],
  states: ['idle', 'eating'],
  duration: 560,
  parts: {
    body: { d: blob(sit), eating: { d: blob(eat) } },
    eye: { d: circle(6.8, 7, 0.8), fill: 1 },
    tail: { d: blob(tail), origin: [15.6, 20], rotate: 0, eating: { rotate: -6 } },
    nut: { d: circle(3.6, 13.4, 1.5), fill: 1, opacity: 0, scale: 0.4, origin: [3.6, 13.4], eating: { opacity: 1, scale: 1 } },
    cap: { d: line(2, 11.6, 5.2, 11.6), opacity: 0, eating: { opacity: 1 } },
  },
  transitions: {
    'idle>eating': {
      body: { span: 0.7, ease: 'outBack' },
      nut: { delay: 0.35, span: 0.5, ease: 'outBack' },
      cap: { delay: 0.45, span: 0.4 },
      tail: { delay: 0.2, span: 0.8, ease: 'spring' },
    },
    'eating>idle': {
      nut: { span: 0.4 },
      cap: { span: 0.3 },
      body: { delay: 0.2, span: 0.8, ease: 'inOut' },
      tail: { span: 0.8, ease: 'inOut' },
    },
  },
  loops: {
    eating: (t) => ({ tail: { rotate: Math.sin(t / 260) * 3 } }),
  },
}));
