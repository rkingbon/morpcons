/** @mc-source  Viral: idle ↔ spreading — the center dot pulses, its three dots each sprout two more branches that pop out new dots. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polar } from '../shapes.js';

const C = [12, 13];
const SPOKES = [-90, 30, 150];
const NODES = SPOKES.map((a) => polar(C[0], C[1], 6, a));
const TIPS = SPOKES.flatMap((a, i) => [-40, 40].map((o) => ({ from: NODES[i], to: polar(NODES[i][0], NODES[i][1], 4.4, a + o) })));
const along = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
const segs = (list) => list.map(([a, b]) => `M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`).join(' ');
const dots = (pts, r) => pts.map(([x, y]) => circle(x, y, r)).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'viral',
  title: 'Viral',
  category: 'community',
  tier: 'paid',
  tags: ['viral', 'spread', 'reach', 'trending', 'share', 'network effect'],
  states: ['idle', 'spreading'],
  duration: 760,
  parts: {
    spokes: { d: segs(NODES.map((n) => [C, n])) },
    twigs: {
      d: segs(TIPS.map(({ from }) => [from, from])), opacity: 0,
      spreading: { d: segs(TIPS.map(({ from, to }) => [from, along(from, to, 0.78)])), opacity: 1 },
    },
    tips: {
      d: dots(TIPS.map(({ from }) => from), 0), opacity: 0, fill: 1,
      spreading: { d: dots(TIPS.map(({ to }) => to), 0.7), opacity: 1 },
    },
    nodes: { d: dots(NODES, 1.3), fill: 1 },
    hub: { d: circle(C[0], C[1], 2), fill: 1, origin: C },
  },
  transitions: {
    'idle>spreading': {
      hub: { span: 0.5, pop: 0.35 },
      twigs: { delay: 0.25, span: 0.45, ease: 'out' },
      tips: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    'spreading>idle': { tips: { span: 0.45, ease: 'in' }, twigs: { delay: 0.25, span: 0.5, ease: 'inOut' } },
  },
}));
