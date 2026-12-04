/** @mc-source  Jellyfish: contracted ↔ drifting — the bell squeezes then relaxes wide and the tentacles ripple. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

const bell = (w, top, bot) => blob([
  [12 - w, bot - 1, 0], [12 - w * 0.88, top + 4.6], [12 - w * 0.5, top + 1.2], [12, top],
  [12 + w * 0.5, top + 1.2], [12 + w * 0.88, top + 4.6], [12 + w, bot - 1, 0],
  [12 + w * 0.5, bot + 0.4], [12, bot - 0.6], [12 - w * 0.5, bot + 0.4],
]);
const T = (pts) => blob(pts, { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'jellyfish',
  title: 'Jellyfish',
  category: 'creatures',
  tier: 'paid',
  tags: ['jellyfish', 'sea', 'ocean', 'drift', 'marine'],
  states: ['contracted', 'drifting'],
  duration: 600,
  parts: {
    bell: { d: bell(6, 3.5, 12), drifting: { d: bell(8, 4.5, 11) } },
    t1: { d: T([[8.6, 12.4], [8.2, 15.4], [9.2, 18], [8.6, 20.5]]), drifting: { d: T([[7.2, 11.6], [5.8, 15], [8, 18], [6.4, 20.8]]) } },
    t2: { d: T([[12, 11.8], [12.4, 15.4], [11.6, 18], [12.2, 20.8]]), drifting: { d: T([[12, 11.2], [13.2, 15], [10.8, 18.4], [12.4, 21]]) } },
    t3: { d: T([[15.4, 12.4], [15.8, 15.4], [14.8, 18], [15.4, 20.5]]), drifting: { d: T([[16.8, 11.6], [18.2, 15], [16, 18], [17.6, 20.8]]) } },
  },
  transitions: {
    'contracted>drifting': {
      bell: { span: 0.75, ease: 'outBack' },
      t1: { delay: 0.15, span: 0.85, ease: 'outBack' },
      t2: { delay: 0.2, span: 0.8, ease: 'outBack' },
      t3: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
    'drifting>contracted': {
      bell: { span: 0.7, ease: 'inOut' },
      t1: { span: 0.7 },
      t2: { delay: 0.05, span: 0.7 },
      t3: { delay: 0.1, span: 0.7 },
    },
  },
  loops: {
    drifting: (t) => {
      const s = (p) => ({ x: Math.sin(t / 300 + p) * 0.6 });
      return { t1: s(0), t2: s(1.2), t3: s(2.4) };
    },
  },
}));
