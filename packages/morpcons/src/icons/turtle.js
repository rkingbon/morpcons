/** @mc-source  Turtle: idle ↔ swimming — the head stretches forward and the flippers paddle in alternating strokes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, line } from '../shapes.js';

const shell = blob([[3.6, 15, 0], [4.8, 10.4], [8.2, 7.2], [12.8, 7.2], [16.2, 10.4], [17.4, 15, 0]]);
const headIdle = [[17.4, 15, 0], [17.8, 12.4], [19.2, 11.4], [20.9, 12], [21.4, 13.8], [20.2, 15], [18.6, 15.3]];
const headSwim = [[17.4, 15, 0], [18.6, 11.4], [20, 10], [21.4, 10.4], [21.8, 12], [20.6, 13.4], [18.8, 14.4]];
const flipper = (bx, by, deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return blob(ellipsePts(0, 2.3, 1.3, 2.3, 8).map(([x, y]) => [bx + x * c - y * s, by + x * s + y * c]));
};

export default registerMorpCon(defineMorpCon({
  name: 'turtle',
  title: 'Turtle',
  category: 'creatures',
  tier: 'paid',
  tags: ['turtle', 'tortoise', 'slow', 'reptile', 'sea'],
  states: ['idle', 'swimming'],
  duration: 560,
  parts: {
    shell: { d: shell },
    tail: { d: line(3.6, 15, 2.2, 16.4) },
    head: { d: blob(headIdle), swimming: { d: blob(headSwim) } },
    eye: { d: circle(19.8, 13.1, 0.8), fill: 1, swimming: { d: circle(20.4, 11.6, 0.8) } },
    front: { d: flipper(14.6, 15.4, -35), origin: [14.6, 15.4], swimming: { rotate: -25 } },
    back: { d: flipper(6.4, 15.4, 35), origin: [6.4, 15.4], swimming: { rotate: 25 } },
  },
  transitions: {
    'idle>swimming': {
      head: { span: 0.6, ease: 'outBack' },
      eye: { span: 0.6, ease: 'outBack' },
      front: { delay: 0.2, span: 0.8, ease: 'outBack' },
      back: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'swimming>idle': { front: { span: 0.5 }, back: { span: 0.5 }, head: { delay: 0.3, span: 0.7 }, eye: { delay: 0.3, span: 0.7 } },
  },
  loops: {
    swimming: (t) => {
      const s = Math.sin(t / 260);
      return { front: { rotate: s * 22 }, back: { rotate: -s * 22 } };
    },
  },
}));
