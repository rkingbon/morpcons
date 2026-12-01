/** @mc-source  Gate: closed ↔ open — the two barred leaves swing inward on their posts. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

// Left leaf: hinge top, free top, free bottom, hinge bottom. Open = swung away, foreshortened.
const L_CLOSED = [[3.5, 8], [12, 8], [12, 20], [3.5, 20]];
const L_OPEN = [[3.5, 8], [8.5, 9.3], [8.5, 18.7], [3.5, 20]];
const mirror = (pts) => pts.map(([x, y]) => [24 - x, y]);
const bar = (p) => {
  const t = 0.5;
  const top = [p[0][0] + (p[1][0] - p[0][0]) * t, p[0][1] + (p[1][1] - p[0][1]) * t];
  const bot = [p[3][0] + (p[2][0] - p[3][0]) * t, p[3][1] + (p[2][1] - p[3][1]) * t];
  return line(top[0], top[1], bot[0], bot[1]);
};

const leaves = {};
for (const [side, closed, open] of [['L', L_CLOSED, L_OPEN], ['R', mirror(L_CLOSED), mirror(L_OPEN)]]) {
  leaves[`leaf${side}`] = { d: polygon(...closed), open: { d: polygon(...open) } };
  leaves[`bar${side}`] = { d: bar(closed), open: { d: bar(open) } };
}

export default registerMorpCon(defineMorpCon({
  name: 'gate',
  title: 'Gate',
  category: 'architecture',
  tier: 'free',
  tags: ['gate', 'entrance', 'fence', 'access', 'entry'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    postL: { d: line(3.5, 5.5, 3.5, 21) },
    capL: { d: circle(3.5, 3.5, 0.8), fill: 1 },
    postR: { d: line(20.5, 5.5, 20.5, 21) },
    capR: { d: circle(20.5, 3.5, 0.8), fill: 1 },
    ...leaves,
  },
  timing: Object.fromEntries(Object.keys(leaves).map((k) => [k, { ease: 'inOut' }])),
  transitions: {
    'open>closed': {
      ...Object.fromEntries(Object.keys(leaves).map((k) => [k, { ease: 'out' }])),
    },
  },
}));
