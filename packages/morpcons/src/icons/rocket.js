/** @mc-source  Rocket idle → launched — it rumbles, lifts off and hovers on an exhaust trail. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const LIFT = { y: -1.5 };
const ship = (extra = {}) => ({ launched: { ...LIFT, ...extra } });

export default registerMorpCon(defineMorpCon({
  name: 'rocket',
  title: 'Rocket',
  category: 'vehicles',
  tier: 'paid',
  tags: ['rocket', 'launch', 'start', 'boost', 'ship', 'deploy', 'launched', 'space'],
  states: ['idle', 'launched'],
  duration: 700,
  parts: {
    body: { d: 'M 12 2.5 C 15.5 5 16.5 9 16.5 13 L 16.5 17 L 7.5 17 L 7.5 13 C 7.5 9 8.5 5 12 2.5 Z', ...ship() },
    finL: { d: poly([7.5, 12], [4.5, 15], [4.5, 19], [7.5, 17]), ...ship() },
    finR: { d: poly([16.5, 12], [19.5, 15], [19.5, 19], [16.5, 17]), ...ship() },
    window: { d: circle(12, 9.5, 2), ...ship() },
    e1: { d: line(12, 20, 12, 23.5), draw: 0, launched: { ...LIFT, draw: 1 } },
    e2: { d: line(9.5, 20, 9.5, 22), draw: 0, launched: { ...LIFT, draw: 1 } },
    e3: { d: line(14.5, 20, 14.5, 22), draw: 0, launched: { ...LIFT, draw: 1 } },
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
