/** @mc-source  Mesh Network: idle → rerouting — the top link breaks and a diagonal path lights up around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const P = { tl: [5, 5], tr: [19, 5], bl: [5, 19], br: [19, 19] };
const T = 4.5;

const nodes = Object.fromEntries(Object.entries(P).map(([k, [x, y]]) => [k, { d: circle(x, y, 2.5), origin: [x, y] }]));

export default registerMorpCon(defineMorpCon({
  name: 'mesh',
  title: 'Mesh Network',
  category: 'networks',
  tier: 'paid',
  tags: ['mesh', 'network', 'nodes', 'reroute', 'iot', 'coverage'],
  states: ['idle', 'rerouting'],
  duration: 560,
  parts: {
    ...nodes,
    topL: { d: line(5 + T, 5, 12, 5), rerouting: { d: line(5 + T, 5, 10, 5) } },
    topR: { d: line(12, 5, 19 - T, 5), rerouting: { d: line(14, 5, 19 - T, 5) } },
    left: { d: line(5, 5 + T, 5, 19 - T) },
    right: { d: line(19, 5 + T, 19, 19 - T) },
    bottom: { d: line(5 + T, 19, 19 - T, 19) },
    diag: { d: line(5 + 3.4, 19 - 3.4, 19 - 3.4, 5 + 3.4), draw: 0, rerouting: { draw: 1 } },
  },
  loops: {
    // traffic now runs tl → bl → tr: those links pulse in sequence
    rerouting: (t) => {
      const w = (i) => 0.45 + 0.55 * Math.pow(Math.max(0, Math.cos(2 * Math.PI * (t / 1400 - i * 0.3))), 2);
      return { left: { opacity: w(0) }, diag: { opacity: w(1) } };
    },
  },
  transitions: {
    'idle>rerouting': {
      topL: { span: 0.4, ease: 'out', shake: 0.8 },
      topR: { span: 0.4, ease: 'out' },
      diag: { delay: 0.35, span: 0.65, ease: 'out' },
      bl: { delay: 0.3, span: 0.4, pop: 0.2 },
    },
    'rerouting>idle': { diag: { span: 0.5 }, topL: { delay: 0.35, span: 0.65, ease: 'out' }, topR: { delay: 0.35, span: 0.65, ease: 'out' } },
  },
}));
