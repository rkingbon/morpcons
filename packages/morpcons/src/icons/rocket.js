/** @mc-source  Rocket idle → launched — it rumbles, lifts off and hovers on an exhaust trail. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const LIFT = { y: -1.5 };
const ship = (extra = {}) => ({ launched: { ...LIFT, ...extra } });

export default registerMorpCon(defineMorpCon({
  name: 'rocket',
  title: 'Rocket',
  category: 'social',
  tier: 'paid',
  tags: ['rocket', 'launch', 'start', 'boost', 'ship', 'deploy', 'launched', 'space'],
  states: ['idle', 'launched'],
  duration: 700,
  parts: {
    body: { d: 'M 12 4 C 14.8 6.2 15.5 9.5 15.5 12.5 L 15.5 15.5 L 8.5 15.5 L 8.5 12.5 C 8.5 9.5 9.2 6.2 12 4 Z', ...ship() },
    finL: { d: poly([8.5, 11.5], [5.5, 14.5], [5.5, 17], [8.5, 15.5]), ...ship() },
    finR: { d: poly([15.5, 11.5], [18.5, 14.5], [18.5, 17], [15.5, 15.5]), ...ship() },
    window: { d: circle(12, 10, 1.6), ...ship() },
    e1: { d: line(12, 18.5, 12, 22), draw: 0, launched: { ...LIFT, draw: 1 } },
    e2: { d: line(9.5, 18.5, 9.5, 20.5), draw: 0, launched: { ...LIFT, draw: 1 } },
    e3: { d: line(14.5, 18.5, 14.5, 20.5), draw: 0, launched: { ...LIFT, draw: 1 } },
  },
  loops: {
    launched: (t) => {
      const j = 0.35 * Math.sin(t / 45);
      const f = (p) => 0.75 + 0.25 * Math.sin(t / 70 + p);
      return {
        body: { x: j }, finL: { x: j }, finR: { x: j }, window: { x: j },
        e1: { x: j, opacity: f(0) }, e2: { x: j, opacity: f(2) }, e3: { x: j, opacity: f(4) },
      };
    },
  },
  transitions: {
    'idle>launched': {
      ...Object.fromEntries(['body', 'finL', 'finR', 'window'].map((k) => [k, { shake: 0.6, hop: 2.5, ease: 'outBack' }])),
      e1: { delay: 0.2, span: 0.6, ease: 'out' },
      e2: { delay: 0.3, span: 0.55, ease: 'out' },
      e3: { delay: 0.3, span: 0.55, ease: 'out' },
    },
    'launched>idle': {
      ...Object.fromEntries(['body', 'finL', 'finR', 'window'].map((k) => [k, { ease: 'spring' }])),
      e1: { span: 0.45 }, e2: { span: 0.4 }, e3: { span: 0.4 },
    },
  },
}));
