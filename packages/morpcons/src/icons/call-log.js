/** @mc-source  Call Log: idle → updated — the call rows shift down and a new incoming call row slides in on top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// outgoing ↗ and incoming ↙ call arrows, one path each
const out = (y) => `M 3 ${y + 2} L 7 ${y - 2} M 4 ${y - 2} L 7 ${y - 2} L 7 ${y + 1}`;
const inc = (y) => `M 7 ${y - 2} L 3 ${y + 2} M 3 ${y - 1} L 3 ${y + 2} L 6 ${y + 2}`;
const row = (y, x2 = 21) => line(11, y, x2, y);

export default registerMorpCon(defineMorpCon({
  name: 'call-log',
  title: 'Call Log',
  category: 'messaging',
  tier: 'paid',
  tags: ['call log', 'call history', 'recent calls', 'phone', 'list', 'calls'],
  states: ['idle', 'updated'],
  revert: { updated: 1800 },
  duration: 560,
  parts: {
    newA: { d: inc(0), opacity: 0, x: -3, updated: { d: inc(5), opacity: 1, x: 0 } },
    newL: { d: row(0, 17), opacity: 0, x: -3, updated: { d: row(5, 17), opacity: 1, x: 0 } },
    newDot: { d: circle(20.5, 5, 1), fill: 1, origin: [20.5, 5], scale: 0, updated: { scale: 1 } },
    a0: { d: out(5), updated: { d: out(12) } },
    l0: { d: row(5), updated: { d: row(12) } },
    a1: { d: inc(12), updated: { d: inc(19) } },
    l1: { d: row(12, 18), updated: { d: row(19, 18) } },
    a2: { d: out(19), updated: { d: out(24), opacity: 0 } },
    l2: { d: row(19), updated: { d: row(24), opacity: 0 } },
  },
  transitions: {
    'idle>updated': {
      a2: { span: 0.5 }, l2: { span: 0.5 },
      a1: { delay: 0.05, span: 0.6 }, l1: { delay: 0.05, span: 0.6 },
      a0: { delay: 0.1, span: 0.6 }, l0: { delay: 0.1, span: 0.6 },
      newA: { delay: 0.35, span: 0.65, ease: 'out' },
      newL: { delay: 0.4, span: 0.6, ease: 'out' },
      newDot: { delay: 0.65, span: 0.35, ease: 'outBack' },
    },
    'updated>idle': { newDot: { span: 0.3 }, newA: { span: 0.4 }, newL: { span: 0.4 } },
  },
}));
