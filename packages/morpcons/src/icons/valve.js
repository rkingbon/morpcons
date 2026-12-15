/** @mc-source  Valve: closed ↔ open — the handwheel turns on its stem and flow lines stream through the pipe on both sides. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const W = [12, 6.3]; // handwheel centre
const WR = 3.3;
const spin = (d) => ({ d, origin: W, open: { rotate: 135 } });
const flow = (x0, x1) => ({ d: line(x0, 16.5, x0, 16.5), opacity: 0, open: { d: line(x0, 16.5, x1, 16.5), opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'valve',
  title: 'Valve',
  category: 'workshop',
  tier: 'paid',
  tags: ['valve', 'tap', 'flow', 'wheel'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    wheel: { d: circle(W[0], W[1], WR) },
    spokeA: spin(line(W[0] - WR, W[1], W[0] + WR, W[1])),
    spokeB: spin(line(W[0], W[1] - WR, W[0], W[1] + WR)),
    stem: { d: line(12, W[1] + WR, 12, 12.5) },
    body: { d: rect(8.5, 12.5, 7, 8, 1.5) },
    pipeL: { d: 'M 3 14.5 L 8.5 14.5 M 3 18.5 L 8.5 18.5' },
    pipeR: { d: 'M 15.5 14.5 L 21 14.5 M 15.5 18.5 L 21 18.5' },
    flowL: flow(3.5, 6.5),
    flowR: flow(17.5, 20.5),
  },
  loops: {
    open: (t) => {
      const p = (t / 700) % 1;
      const f = { x: 1.2 * p, opacity: Math.min(1, (1 - p) * 3, p * 6 + 0.2) };
      return { flowL: f, flowR: f };
    },
  },
  transitions: {
    'closed>open': {
      spokeA: { span: 0.7, ease: 'outBack' },
      spokeB: { span: 0.7, ease: 'outBack' },
      flowL: { delay: 0.5, span: 0.5, ease: 'out' },
      flowR: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'open>closed': { flowL: { span: 0.4 }, flowR: { span: 0.4 }, spokeA: { delay: 0.2, span: 0.8, ease: 'outBack' }, spokeB: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
}));
