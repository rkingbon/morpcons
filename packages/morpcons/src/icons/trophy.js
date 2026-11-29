/** @mc-source  Trophy → Won — the cup jumps, fills and throws off shine lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar } from '../shapes.js';

const O = [12, 21];
const shine = {};
[-160, -125, -55, -20].forEach((a, i) => {
  const [x1, y1] = polar(12, 9, 8.5, a);
  const [x2, y2] = polar(12, 9, 9.5, a);
  const [x3, y3] = polar(12, 9, 10.5, a);
  const [x4, y4] = polar(12, 9, 12.5, a);
  shine[`s${i}`] = { d: line(x1, y1, x2, y2), opacity: 0, won: { d: line(x3, y3, x4, y4) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'trophy',
  title: 'Trophy',
  category: 'social',
  tier: 'paid',
  tags: ['trophy', 'award', 'win', 'prize', 'achievement', 'cup', 'won', 'winner'],
  states: ['idle', 'won'],
  duration: 600,
  parts: {
    cup: { d: 'M 6.5 3 L 17.5 3 L 17.5 9 A 5.5 5.5 0 0 1 6.5 9 Z', origin: O, won: { fill: 1 } },
    handleL: { d: 'M 6.5 5 L 4.5 5 A 2 2 0 0 0 4.5 9 L 6.5 9', origin: O },
    handleR: { d: 'M 17.5 5 L 19.5 5 A 2 2 0 0 1 19.5 9 L 17.5 9', origin: O },
    stem: { d: line(12, 14.5, 12, 21), origin: O },
    base: { d: line(8, 21, 16, 21), origin: O },
    ...shine,
  },
  transitions: {
    'idle>won': {
      ...Object.fromEntries(['cup', 'handleL', 'handleR', 'stem'].map((k) => [k, { hop: 2.5, pop: 0.12, ease: 'out' }])),
      base: { pop: 0.12 },
      ...Object.fromEntries(Object.keys(shine).map((k, i) => [k, { delay: 0.25 + i * 0.03, span: 0.65, flash: 1, ease: 'out' }])),
    },
    'won>idle': { cup: { span: 0.6 } },
  },
}));
