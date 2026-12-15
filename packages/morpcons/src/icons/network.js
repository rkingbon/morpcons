/** @mc-source  Network: idle → active — the nodes light up and the links pulse one by one around the triangle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const N = { A: [12, 5], B: [5, 18.5], C: [19, 18.5] };
const R = 2.5;
const TRIM = 4.5;

const link = ([x1, y1], [x2, y2]) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  return line(x1 + ux * TRIM, y1 + uy * TRIM, x2 - ux * TRIM, y2 - uy * TRIM);
};

const nodes = Object.fromEntries(
  Object.entries(N).map(([k, [x, y]]) => [`n${k}`, { d: circle(x, y, R), origin: [x, y], active: { fill: 1 } }]),
);
const links = {
  ab: { d: link(N.A, N.B) },
  bc: { d: link(N.B, N.C) },
  ca: { d: link(N.C, N.A) },
};
const linkKeys = Object.keys(links);

export default registerMorpCon(defineMorpCon({
  name: 'network',
  title: 'Network',
  category: 'networks',
  tier: 'free',
  tags: ['network', 'nodes', 'connections', 'topology', 'graph', 'links'],
  states: ['idle', 'active'],
  duration: 560,
  parts: { ...links, ...nodes },
  loops: {
    // a brightness pulse runs around the triangle A → B → C
    active: (t) => {
      const out = {};
      linkKeys.forEach((k, i) => {
        const v = Math.pow(Math.max(0, Math.cos(2 * Math.PI * (t / 1500 - i / 3))), 3);
        out[k] = { opacity: 0.45 + 0.55 * v };
      });
      return out;
    },
  },
  transitions: {
    'idle>active': {
      nA: { span: 0.4, pop: 0.2 },
      ab: { delay: 0.15, span: 0.4 },
      nB: { delay: 0.3, span: 0.4, pop: 0.2 },
      bc: { delay: 0.45, span: 0.4 },
      nC: { delay: 0.6, span: 0.4, pop: 0.2 },
    },
    'active>idle': { nA: { span: 0.5 }, nB: { delay: 0.2, span: 0.5 }, nC: { delay: 0.4, span: 0.5 } },
  },
}));
