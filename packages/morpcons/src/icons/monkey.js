/** @mc-source  Monkey: idle ↔ swinging — an arm reaches up to a branch and the monkey swings like a pendulum. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, blob, circle, ellipsePts, line } from '../shapes.js';

const O = [12, 2.5];
const smile = blob([[9.6, 16.2], [12, 17.6], [14.4, 16.2]], { closed: false });
const SW = (extra = {}) => ({ origin: O, ...extra });

export default registerMorpCon(defineMorpCon({
  name: 'monkey',
  title: 'Monkey',
  category: 'creatures',
  tier: 'paid',
  tags: ['monkey', 'ape', 'jungle', 'zoo', 'primate'],
  states: ['idle', 'swinging'],
  duration: 560,
  parts: {
    branch: { d: line(3, 2.5, 21, 2.5), draw: 0, swinging: { draw: 1 } },
    arm: { d: line(12, 2.5, 12, 7.8), origin: O, draw: 0, swinging: { draw: 1 } },
    head: { d: blob(ellipsePts(12, 14, 6.4, 6.2, 12)), origin: O },
    earL: { d: arc(5.2, 14, 2.4, 70, 290), origin: O },
    earR: { d: arc(18.8, 14, 2.4, -110, 110), origin: O },
    eyeL: { d: circle(9.8, 12.6, 0.9), fill: 1, origin: O },
    eyeR: { d: circle(14.2, 12.6, 0.9), fill: 1, origin: O },
    smile: { d: smile, origin: O },
  },
  transitions: {
    'idle>swinging': {
      branch: { span: 0.5, ease: 'out' },
      arm: { delay: 0.3, span: 0.5, ease: 'out' },
    },
    'swinging>idle': {
      arm: { span: 0.4 },
      branch: { delay: 0.3, span: 0.5 },
    },
  },
  loops: {
    swinging: (t) => {
      const r = { rotate: Math.sin(t / 330) * 14 };
      return { arm: r, head: r, earL: r, earR: r, eyeL: r, eyeR: r, smile: r };
    },
  },
}));
