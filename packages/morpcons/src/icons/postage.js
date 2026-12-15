/** @mc-source  Postage Stamp: idle → stamped — a wavy postmark rolls across the perforated stamp. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Rectangle whose edges are bitten by small half-circle perforations.
function perforated(x0, y0, x1, y1, n, m, r) {
  const pts = [];
  let d = `M ${f(x0)} ${f(y0)}`;
  const edge = (ax, ay, bx, by, k) => {
    for (let i = 1; i <= k; i++) {
      const t = i / (k + 1);
      const cx = ax + (bx - ax) * t, cy = ay + (by - ay) * t;
      const ux = (bx - ax) / Math.hypot(bx - ax, by - ay), uy = (by - ay) / Math.hypot(bx - ax, by - ay);
      d += ` L ${f(cx - ux * r)} ${f(cy - uy * r)} A ${r} ${r} 0 0 0 ${f(cx + ux * r)} ${f(cy + uy * r)}`;
    }
    d += ` L ${f(bx)} ${f(by)}`;
  };
  edge(x0, y0, x1, y0, n); edge(x1, y0, x1, y1, m); edge(x1, y1, x0, y1, n); edge(x0, y1, x0, y0, m);
  return d + ' Z';
}
const wave = (y) => `M 11 ${y} C 13 ${y - 1.5} 15 ${y + 1.5} 17 ${y} C 19 ${y - 1.5} 21 ${y + 1.5} 22 ${y}`;

export default registerMorpCon(defineMorpCon({
  name: 'postage',
  title: 'Postage Stamp',
  category: 'shipping',
  tier: 'paid',
  tags: ['postage', 'stamp', 'post', 'mail', 'postmark'],
  states: ['idle', 'stamped'],
  duration: 760,
  parts: {
    stamp: { d: perforated(3, 4, 15, 20, 2, 3, 1) },
    sun: { d: circle(9, 12, 2.5) },
    w1: { d: wave(9.5), draw: 0, stamped: { draw: 1 } },
    w2: { d: wave(14.5), draw: 0, stamped: { draw: 1 } },
  },
  transitions: {
    'idle>stamped': { w1: { span: 0.7, ease: 'inOut' }, w2: { delay: 0.15, span: 0.7, ease: 'inOut' }, stamp: { delay: 0.05, span: 0.4, pop: -0.05 } },
    'stamped>idle': { w1: { span: 0.5 }, w2: { span: 0.5 } },
  },
}));
