/** @mc-source  Reasoning: idle → thinking → done — a small tree of nodes lights one path step by step and the final node becomes a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const R = 2;
const P = { r: [12, 4.5], a: [6, 12], b: [18, 12], e: [6, 19.5], c: [18, 19.5] };
const seg = (a, b) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), g = R + 1.3;
  return line(a[0] + (dx / l) * g, a[1] + (dy / l) * g, b[0] - (dx / l) * g, b[1] - (dy / l) * g);
};
const node = (k, extra = {}) => ({ d: circle(P[k][0], P[k][1], R), origin: P[k], ...extra });
const lit = { thinking: { fill: 1 }, done: { fill: 1 } };
const dim = { thinking: { opacity: 0.35 }, done: { opacity: 0.35 } };
const P_ = 1500;
const step = (t, i) => {
  const ph = ((t % P_) / P_) * 3; // three beats: r, b, c
  return Math.max(0.25, 1 - Math.abs(ph - i - 0.5) * 1.2);
};

export default registerMorpCon(defineMorpCon({
  name: 'reasoning',
  title: 'Reasoning',
  category: 'ai',
  tier: 'paid',
  tags: ['reasoning', 'think', 'chain', 'logic', 'steps', 'thought'],
  states: ['idle', 'thinking', 'done'],
  revert: { done: 1800 },
  duration: 560,
  parts: {
    ra: { d: seg(P.r, P.a), ...dim },
    rb: { d: seg(P.r, P.b) },
    ae: { d: seg(P.a, P.e), ...dim },
    bc: { d: seg(P.b, P.c) },
    r: node('r', lit),
    a: node('a', dim),
    b: node('b', lit),
    e: node('e', dim),
    c: node('c', { thinking: { fill: 1 }, done: { scale: 0, opacity: 0 } }),
    check: { d: poly([14.5, 19], [17, 21.5], [21.5, 17]), draw: 0, done: { draw: 1 } },
  },
  loops: {
    thinking: (t) => ({ r: { opacity: step(t, 0) }, b: { opacity: step(t, 1) }, c: { opacity: step(t, 2) } }),
  },
  transitions: {
    'idle>thinking': {
      ra: { span: 0.5 }, a: { span: 0.5 }, ae: { span: 0.5 }, e: { span: 0.5 },
      r: { span: 0.3, pop: 0.3 }, b: { delay: 0.3, span: 0.3, pop: 0.3 }, c: { delay: 0.6, span: 0.3, pop: 0.3 },
    },
    'thinking>done': { c: { span: 0.4, ease: 'in' }, check: { delay: 0.35, span: 0.65, ease: 'out', pop: 0.15 } },
    'done>idle': { check: { span: 0.35 }, c: { delay: 0.3, span: 0.7, ease: 'outBack' }, r: { delay: 0.2, span: 0.6 }, b: { delay: 0.2, span: 0.6 } },
  },
}));
