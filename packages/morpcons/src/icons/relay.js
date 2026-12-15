/** @mc-source  Relay: idle → relayed — the arrow leaves the first leg, swings past the middle dot and lands on the second leg. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const head = ([x, y], deg, s = 3) => {
  const r = (deg * Math.PI) / 180;
  const bx = x - Math.cos(r) * s, by = y - Math.sin(r) * s;
  const nx = -Math.sin(r) * s, ny = Math.cos(r) * s;
  return poly([bx + nx, by + ny], [x, y], [bx - nx, by - ny]);
};
const A = [4, 17.5];
const B = [12, 6.5];
const C = [20, 17.5];
const GAP = 3.8;
// arrow from p to q, kept clear of both dots
const leg = (p, q) => {
  const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy);
  const ux = dx / l, uy = dy / l;
  const s = [p[0] + ux * GAP, p[1] + uy * GAP];
  const e = [q[0] - ux * GAP, q[1] - uy * GAP];
  return { shaft: line(...s, ...e), head: head(e, (Math.atan2(dy, dx) * 180) / Math.PI, 2.8) };
};
const L1 = leg(A, B);
const L2 = leg(B, C);

export default registerMorpCon(defineMorpCon({
  name: 'relay',
  title: 'Relay',
  category: 'pointers',
  tier: 'paid',
  tags: ['relay', 'pass', 'chain', 'forward', 'hand off', 'hop'],
  states: ['idle', 'relayed'],
  duration: 600,
  revert: { relayed: 1800 },
  parts: {
    a: { d: circle(...A, 1.2), fill: 1, origin: A },
    b: { d: circle(...B, 1.2), fill: 1, origin: B },
    c: { d: circle(...C, 1.2), fill: 1, origin: C },
    shaft: { d: L1.shaft, relayed: { d: L2.shaft } },
    head: { d: L1.head, relayed: { d: L2.head } },
  },
  transitions: {
    'idle>relayed': {
      b: { delay: 0.25, span: 0.45, pop: 0.35 },
      c: { delay: 0.7, span: 0.3, pop: 0.35 },
    },
    'relayed>idle': {
      b: { delay: 0.25, span: 0.45, pop: 0.35 },
      a: { delay: 0.7, span: 0.3, pop: 0.35 },
    },
  },
}));
