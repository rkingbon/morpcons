/** @mc-source  Knowledge Base: idle ↔ indexed — the dots above the open book link up into a small connected graph. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

const sh = (pts) => blob(pts.map(([x, y], i) => [x, y, i === 1 || i === 4 ? 1 : 0.25]));
const leftPage = [[12, 15], [8, 13.5], [3, 13.5], [3, 19.5], [8, 19.5], [12, 21]];
const rightPage = [[12, 15], [16, 13.5], [21, 13.5], [21, 19.5], [16, 19.5], [12, 21]];
const N = [[6, 8.5], [12, 3.5], [18, 8.5]];
const seg = (a, b, g = 2) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
  return line(a[0] + (dx / l) * g, a[1] + (dy / l) * g, b[0] - (dx / l) * g, b[1] - (dy / l) * g);
};

export default registerMorpCon(defineMorpCon({
  name: 'knowledge-base',
  title: 'Knowledge Base',
  category: 'ai',
  tier: 'paid',
  tags: ['knowledge', 'docs', 'index', 'rag', 'library', 'base'],
  states: ['idle', 'indexed'],
  duration: 600,
  parts: {
    left: { d: sh(leftPage) },
    right: { d: sh(rightPage) },
    spine: { d: line(12, 15, 12, 21) },
    n0: { d: circle(N[0][0], N[0][1], 0.7), fill: 1, origin: N[0] },
    n1: { d: circle(N[1][0], N[1][1], 0.7), fill: 1, origin: N[1] },
    n2: { d: circle(N[2][0], N[2][1], 0.7), fill: 1, origin: N[2] },
    e0: { d: seg(N[0], N[1]), draw: 0, indexed: { draw: 1 } },
    e1: { d: seg(N[1], N[2]), draw: 0, indexed: { draw: 1 } },
    e2: { d: seg(N[0], N[2]), draw: 0, indexed: { draw: 1 } },
  },
  transitions: {
    'idle>indexed': {
      e0: { span: 0.4, ease: 'out' },
      e1: { delay: 0.25, span: 0.4, ease: 'out' },
      e2: { delay: 0.5, span: 0.4, ease: 'out' },
      n0: { span: 0.3, pop: 0.5 },
      n1: { delay: 0.25, span: 0.3, pop: 0.5 },
      n2: { delay: 0.5, span: 0.3, pop: 0.5 },
    },
    'indexed>idle': { e2: { span: 0.5 }, e1: { delay: 0.15, span: 0.5 }, e0: { delay: 0.3, span: 0.5 } },
  },
}));
