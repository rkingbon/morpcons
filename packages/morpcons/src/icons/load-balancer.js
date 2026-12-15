/** @mc-source  Load Balancer: idle → balancing — a node appears at the split and the three outputs light in turn. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const S = [9, 12];
const out = {
  top: { d: 'M 9 12 C 12 12 12.5 5.5 15.5 5.5 L 20.5 5.5', head: poly([18.5, 3.5], [20.5, 5.5], [18.5, 7.5]) },
  mid: { d: 'M 9 12 C 12 12 12.5 12 15.5 12 L 20.5 12', head: poly([18.5, 10], [20.5, 12], [18.5, 14]) },
  bot: { d: 'M 9 12 C 12 12 12.5 18.5 15.5 18.5 L 20.5 18.5', head: poly([18.5, 16.5], [20.5, 18.5], [18.5, 20.5]) },
};
const parts = {
  input: { d: line(3, 12, 9, 12) },
  node: { d: circle(S[0], S[1], 1.4), fill: 1, origin: S, opacity: 0, scale: 0.3, balancing: { opacity: 1, scale: 1 } },
};
for (const [k, { d, head }] of Object.entries(out)) {
  parts[k] = { d };
  parts[`${k}Head`] = { d: head, origin: [20.5, { top: 5.5, mid: 12, bot: 18.5 }[k]] };
}
const keys = Object.keys(out);

export default registerMorpCon(defineMorpCon({
  name: 'load-balancer',
  title: 'Load Balancer',
  category: 'networks',
  tier: 'paid',
  tags: ['load balancer', 'traffic', 'distribute', 'scale', 'proxy', 'servers'],
  states: ['idle', 'balancing'],
  duration: 500,
  parts,
  loops: {
    // round robin: one route at a time is bright
    balancing: (t) => {
      const o = {};
      keys.forEach((k, i) => {
        const v = Math.pow(Math.max(0, Math.cos(2 * Math.PI * (t / 1500 - i / 3))), 4);
        const op = 0.4 + 0.6 * v;
        o[k] = { opacity: op };
        o[`${k}Head`] = { opacity: op, x: 0.8 * v };
      });
      return o;
    },
  },
  transitions: {
    'idle>balancing': {
      node: { span: 0.5, ease: 'outBack' },
      ...Object.fromEntries(keys.map((k, i) => [`${k}Head`, { delay: 0.25 + i * 0.15, span: 0.45, pop: 0.2 }])),
    },
    'balancing>idle': { node: { span: 0.5 } },
  },
}));
