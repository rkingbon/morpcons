/** @mc-source  Neural Network: idle ↔ active — a pulse runs from the input pair through the hidden pair, each layer pops as it passes, and the output ring fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const r = 1.5; // solid input / hidden nodes
const R = 2.75; // output ring
const IN = [[4.5, 5.5], [4.5, 18.5]];
const MID = [[12, 5.5], [12, 18.5]];
const OUT = [18.25, 12];
// a link from node centre a to the edge of the output ring
const toOut = (a) => {
  const dx = OUT[0] - a[0], dy = OUT[1] - a[1], l = Math.hypot(dx, dy);
  return line(a[0], a[1], OUT[0] - (dx / l) * (R + 1), OUT[1] - (dy / l) * (R + 1));
};
const node = (p) => ({ d: circle(p[0], p[1], r), fill: 1, origin: p });

export default registerMorpCon(defineMorpCon({
  name: 'neural-net',
  title: 'Neural Network',
  category: 'ai',
  tier: 'free',
  tags: ['neural', 'network', 'model', 'deep learning', 'ai', 'nodes'],
  states: ['idle', 'active'],
  duration: 650,
  parts: {
    a0: { d: line(...IN[0], ...MID[0]) },
    a1: { d: line(...IN[1], ...MID[1]) },
    x0: { d: line(...IN[0], ...MID[1]) },
    x1: { d: line(...IN[1], ...MID[0]) },
    b0: { d: toOut(MID[0]) },
    b1: { d: toOut(MID[1]) },
    i0: node(IN[0]),
    i1: node(IN[1]),
    m0: node(MID[0]),
    m1: node(MID[1]),
    out: { d: circle(...OUT, R), origin: OUT, active: { fill: 1 } },
    pulse: { d: circle(4.5, 12, 1.2), fill: 1, opacity: 0, active: { d: circle(18.25, 12, 1.2) } },
  },
  transitions: {
    'idle>active': {
      i0: { span: 0.3, pop: 0.35 }, i1: { span: 0.3, pop: 0.35 },
      pulse: { span: 0.7, ease: 'inOut', flash: 1 },
      m0: { delay: 0.25, span: 0.3, pop: 0.35 }, m1: { delay: 0.25, span: 0.3, pop: 0.35 },
      out: { delay: 0.55, span: 0.45, ease: 'outBack', pop: 0.25 },
    },
    'active>idle': {
      out: { span: 0.5, ease: 'inOut' },
    },
  },
}));
