/** @mc-source  Broom: idle → sweeping — the broom swings across the floor side to side and little dust puffs scatter from the bristles. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const pivot = [12, 3];
const broom = ['handle', 'head', 'b1', 'b2'];
const puffs = [[3.5, 19.5], [5, 16.5], [20.5, 19.5]];

export default registerMorpCon(defineMorpCon({
  name: 'broom',
  title: 'Broom',
  category: 'household',
  tier: 'paid',
  tags: ['broom', 'sweep', 'clean', 'floor', 'chores'],
  states: ['idle', 'sweeping'],
  duration: 600,
  parts: {
    handle: { d: line(12, 3, 12, 12.5), origin: pivot },
    head: { d: polygon([9, 12.5], [15, 12.5], [17, 20.5], [7, 20.5]), origin: pivot },
    b1: { d: line(10.3, 16, 10, 20.5), origin: pivot },
    b2: { d: line(13.7, 16, 14, 20.5), origin: pivot },
    ...Object.fromEntries(puffs.map(([x, y], i) => [`p${i}`, { d: circle(x, y, 0.9), fill: 1, origin: [x, y], scale: 0, opacity: 0, sweeping: { scale: 1, opacity: 1 } }])),
  },
  loops: {
    sweeping: (t) => {
      const r = 9 * Math.sin(t / 240);
      const out = Object.fromEntries(broom.map((k) => [k, { rotate: r }]));
      puffs.forEach((_, i) => { out[`p${i}`] = { opacity: 0.5 + 0.5 * Math.cos(t / 240 + i * 2) }; });
      return out;
    },
  },
  transitions: {
    'idle>sweeping': {
      ...Object.fromEntries(broom.map((k) => [k, { span: 0.5, wiggle: 8 }])),
      p0: { delay: 0.3, span: 0.5, ease: 'outBack' }, p1: { delay: 0.4, span: 0.5, ease: 'outBack' }, p2: { delay: 0.45, span: 0.5, ease: 'outBack' },
    },
    'sweeping>idle': { p0: { span: 0.4 }, p1: { span: 0.4 }, p2: { span: 0.4 } },
  },
}));
