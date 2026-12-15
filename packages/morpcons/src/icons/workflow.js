/** @mc-source  Workflow: idle ↔ running — a pulse runs through three nodes along the elbow connectors, lighting each node as it passes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

const A = rect(2.5, 3, 6, 6, 1.5);
const Bn = rect(15.5, 9, 6, 6, 1.5);
const C = rect(2.5, 15, 6, 6, 1.5);
// pulse route: A centre → down → right through B → down to C centre
const route = [[5.5, 5.5], [5.5, 12], [18.5, 12], [18.5, 18.5]];
const segs = route.slice(1).map((p, i) => Math.hypot(p[0] - route[i][0], p[1] - route[i][1]));
const total = segs.reduce((a, b) => a + b, 0);
const at = (s) => {
  for (let i = 0; i < segs.length; i++) {
    if (s <= segs[i]) {
      const k = s / segs[i];
      return [route[i][0] + (route[i + 1][0] - route[i][0]) * k, route[i][1] + (route[i + 1][1] - route[i][1]) * k];
    }
    s -= segs[i];
  }
  return route[route.length - 1];
};
const P = 1800;
const glow = (s, at0) => Math.max(0, 1 - Math.abs(s - at0) / 5);

export default registerMorpCon(defineMorpCon({
  name: 'workflow',
  title: 'Workflow',
  category: 'ai',
  tier: 'free',
  tags: ['workflow', 'automation', 'flow', 'nodes', 'process', 'pipeline'],
  states: ['idle', 'running'],
  duration: 480,
  parts: {
    link1: { d: poly([8.5, 6], [18.5, 6], [18.5, 9]) },
    link2: { d: poly([18.5, 15], [18.5, 18], [8.5, 18]) },
    fillA: { d: A, fill: 1, opacity: 0, origin: [5.5, 6], running: { opacity: 1 } },
    fillB: { d: Bn, fill: 1, origin: [18.5, 12], opacity: 0, running: { opacity: 1 } },
    fillC: { d: C, fill: 1, opacity: 0, origin: [5.5, 18], running: { opacity: 1 } },
    a: { d: A, origin: [5.5, 6] },
    b: { d: Bn, origin: [18.5, 12] },
    c: { d: C, origin: [5.5, 18] },
    pulse: { d: circle(5.5, 6, 0.6), fill: 1, opacity: 0, running: { opacity: 1 } },
  },
  loops: {
    running: (t) => {
      const s = ((t % P) / P) * (total + 6) - 3; // a short rest at both ends
      const c = Math.max(0, Math.min(total, s));
      const [x, y] = at(c);
      return {
        pulse: { x: x - 5.5, y: y - 6, opacity: s < 0 || s > total ? 0 : 1 },
        fillA: { opacity: glow(c, 0) },
        fillB: { opacity: glow(c, total / 2) },
        fillC: { opacity: glow(c, total) },
      };
    },
  },
  transitions: {
    'idle>running': { a: { pop: 0.12 }, b: { delay: 0.15, span: 0.85, pop: 0.12 }, c: { delay: 0.3, span: 0.7, pop: 0.12 } },
  },
}));
