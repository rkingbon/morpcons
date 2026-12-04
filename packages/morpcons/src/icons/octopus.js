/** @mc-source  Octopus: curled ↔ waving — the tentacles unroll from tight curls and sway in a staggered wave. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts } from '../shapes.js';

const T = (pts) => blob(pts, { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'octopus',
  title: 'Octopus',
  category: 'creatures',
  tier: 'paid',
  tags: ['octopus', 'squid', 'sea', 'tentacle', 'ocean'],
  states: ['curled', 'waving'],
  duration: 600,
  parts: {
    head: { d: blob(ellipsePts(12, 8.5, 7, 6.5, 12)) },
    eyeL: { d: circle(9.4, 8.2, 0.9), fill: 1 },
    eyeR: { d: circle(14.6, 8.2, 0.9), fill: 1 },
    t1: { d: T([[6.8, 13.6], [5.2, 16.4], [6.2, 19], [8, 18.2]]), waving: { d: T([[6.8, 13.6], [4.4, 16.4], [6.6, 19], [4, 21.2]]) } },
    t2: { d: T([[12, 15], [12, 18], [13.8, 19.4], [14.4, 17.8]]), waving: { d: T([[12, 15], [13.4, 17.6], [10.6, 19.6], [12, 21.6]]) } },
    t3: { d: T([[17.2, 13.6], [18.8, 16.4], [17.8, 19], [16, 18.2]]), waving: { d: T([[17.2, 13.6], [19.6, 16.4], [17.4, 19], [20, 21.2]]) } },
  },
  transitions: {
    'curled>waving': {
      t1: { span: 0.7, ease: 'outBack' },
      t2: { delay: 0.12, span: 0.7, ease: 'outBack' },
      t3: { delay: 0.24, span: 0.7, ease: 'outBack' },
    },
    'waving>curled': {
      t3: { span: 0.7, ease: 'inOut' },
      t2: { delay: 0.12, span: 0.7, ease: 'inOut' },
      t1: { delay: 0.24, span: 0.7, ease: 'inOut' },
    },
  },
  loops: {
    waving: (t) => {
      const s = (p) => ({ x: Math.sin(t / 260 + p) * 0.7 });
      return { t1: s(0), t2: s(1.4), t3: s(2.8) };
    },
  },
}));
