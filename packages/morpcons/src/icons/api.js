/** @mc-source  API: idle → requesting → responded — the request arrow shoots right, then the reply arrow returns left and the braces pop. */
import { defineMorpCon, registerMorpCon } from '../core.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Curly brace with its spine at x; s = 1 opens right (left brace), -1 opens left.
const brace = (x, s, y0 = 4, y1 = 20) => {
  const X = (dx) => f(x + s * dx);
  const ym = (y0 + y1) / 2;
  return `M ${X(2)} ${y0} C ${X(0.5)} ${y0} ${X(0)} ${y0 + 0.5} ${X(0)} ${y0 + 2} L ${X(0)} ${ym - 1.5} ` +
    `C ${X(0)} ${ym - 0.5} ${X(-0.5)} ${ym} ${X(-1.5)} ${ym} C ${X(-0.5)} ${ym} ${X(0)} ${ym + 0.5} ${X(0)} ${ym + 1.5} ` +
    `L ${X(0)} ${y1 - 2} C ${X(0)} ${y1 - 0.5} ${X(0.5)} ${y1} ${X(2)} ${y1}`;
};
// Arrow from x0 to x1 at height y, as one path (stem + open head).
const arrow = (x0, x1, y) => {
  const s = Math.sign(x1 - x0);
  return `M ${x0} ${y} L ${x1} ${y} M ${x1 - 2.5 * s} ${y - 2.5} L ${x1} ${y} L ${x1 - 2.5 * s} ${y + 2.5}`;
};

export default registerMorpCon(defineMorpCon({
  name: 'api',
  title: 'API',
  category: 'developer',
  tier: 'free',
  tags: ['api', 'endpoint', 'request', 'response', 'rest', 'integration'],
  states: ['idle', 'requesting', 'responded'],
  revert: { responded: 1800 },
  duration: 460,
  parts: {
    left: { d: brace(5, 1), origin: [5, 12] },
    right: { d: brace(19, -1), origin: [19, 12] },
    req: { d: arrow(9, 15, 9), requesting: { d: arrow(10, 16, 9) }, responded: { d: arrow(9, 15, 9) } },
    res: {
      d: arrow(15, 9, 15),
      requesting: { d: arrow(15, 13, 15), draw: 0.0, opacity: 0 },
      responded: { d: arrow(15, 9, 15) },
    },
  },
  loops: {
    requesting: (t) => {
      const p = ((t / 700) % 1);
      return { req: { x: -1 + 2 * p, opacity: p < 0.8 ? 1 : 1 - (p - 0.8) * 3 } };
    },
  },
  transitions: {
    'idle>requesting': { req: { ease: 'outBack' }, res: { span: 0.5 } },
    'requesting>responded': {
      req: { span: 0.5 },
      res: { delay: 0.2, span: 0.8, ease: 'out' },
      left: { delay: 0.4, span: 0.6, pop: 0.12 },
      right: { delay: 0.4, span: 0.6, pop: 0.12 },
    },
    'responded>idle': {},
  },
}));
