/** @mc-source  Cluster: idle ↔ scaling — the top node drops to the hub, links swing to the corners and two new nodes pop in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, polar } from '../shapes.js';

const hex = (cx, cy, r = 3) => polygon(...[0, 1, 2, 3, 4, 5].map((i) => polar(cx, cy, r, -90 + i * 60)));
// Link between two node centres, trimmed so it stops short of both hexagons.
const link = ([ax, ay], [bx, by], pad = 4.2) => {
  const L = Math.hypot(bx - ax, by - ay);
  const ux = (bx - ax) / L, uy = (by - ay) / L;
  return line(ax + ux * pad, ay + uy * pad, bx - ux * pad, by - uy * pad);
};

const A0 = [12, 5.5], B0 = [5.5, 17.5], C0 = [18.5, 17.5];
const A1 = [12, 12], B1 = [5.5, 18.5], C1 = [18.5, 18.5], D1 = [5.5, 5.5], E1 = [18.5, 5.5];

export default registerMorpCon(defineMorpCon({
  name: 'cluster',
  title: 'Cluster',
  category: 'developer',
  tier: 'paid',
  tags: ['cluster', 'kubernetes', 'nodes', 'scale', 'orchestration', 'infra'],
  states: ['idle', 'scaling'],
  duration: 620,
  parts: {
    a: { d: hex(...A0), scaling: { d: hex(...A1) } },
    b: { d: hex(...B0), scaling: { d: hex(...B1) } },
    c: { d: hex(...C0), scaling: { d: hex(...C1) } },
    d: { d: hex(...D1), origin: D1, scale: 0, opacity: 0, scaling: { scale: 1, opacity: 1 } },
    e: { d: hex(...E1), origin: E1, scale: 0, opacity: 0, scaling: { scale: 1, opacity: 1 } },
    ab: { d: link(A0, B0), scaling: { d: link(A1, B1) } },
    ac: { d: link(A0, C0), scaling: { d: link(A1, C1) } },
    bc: { d: link(B0, C0), scaling: { draw: 0, opacity: 0 } },
    ad: { d: link(A1, D1), draw: 0, scaling: { draw: 1 } },
    ae: { d: link(A1, E1), draw: 0, scaling: { draw: 1 } },
  },
  transitions: {
    'idle>scaling': {
      bc: { span: 0.35 },
      a: { span: 0.6 }, b: { span: 0.6 }, c: { span: 0.6 }, ab: { span: 0.6 }, ac: { span: 0.6 },
      ad: { delay: 0.45, span: 0.4, ease: 'out' }, ae: { delay: 0.5, span: 0.4, ease: 'out' },
      d: { delay: 0.6, span: 0.4, ease: 'outBack' }, e: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'scaling>idle': {
      d: { span: 0.35, ease: 'in' }, e: { span: 0.35, ease: 'in' },
      ad: { span: 0.35 }, ae: { span: 0.35 },
      a: { delay: 0.3, span: 0.7 }, b: { delay: 0.3, span: 0.7 }, c: { delay: 0.3, span: 0.7 },
      ab: { delay: 0.3, span: 0.7 }, ac: { delay: 0.3, span: 0.7 }, bc: { delay: 0.6, span: 0.4 },
    },
  },
}));
