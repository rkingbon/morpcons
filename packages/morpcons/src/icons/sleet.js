/** @mc-source  Sleet: idle ↔ falling — rain streaks and ice dots slip out of the cloud together and keep falling. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const cloud = (ox, oy, s) => {
  const P = (x, y) => `${f(ox + x * s)} ${f(oy + y * s)}`, r = (v) => f(v * s);
  return `M ${P(17.5, 19)} L ${P(9, 19)} A ${r(7)} ${r(7)} 0 1 1 ${P(15.71, 10)} L ${P(17.5, 10)} A ${r(4.5)} ${r(4.5)} 0 1 1 ${P(17.5, 19)} Z`;
};
// slanted streak starting at (x, y), length l
const streak = (x, y, l) => line(x, y, x - l * 0.37, y + l * 0.93);

export default registerMorpCon(defineMorpCon({
  name: 'sleet',
  title: 'Sleet',
  category: 'sky',
  tier: 'paid',
  tags: ['sleet', 'mixed', 'freezing', 'rain', 'snow'],
  states: ['idle', 'falling'],
  duration: 600,
  parts: {
    cloud: { d: cloud(3, -0.75, 0.75) },
    r1: { d: streak(8.5, 16, 1.2), falling: { d: streak(8.5, 16, 3.6) } },
    r2: { d: streak(17, 16, 1.2), falling: { d: streak(17, 16, 3.6) } },
    i1: { d: circle(12.8, 16.6, 0.7), fill: 1, falling: { d: circle(12.8, 17.4, 0.7) } },
    i2: { d: circle(11, 21.2, 0.2), fill: 1, opacity: 0, falling: { d: circle(11, 21.2, 0.7), opacity: 1 } },
  },
  transitions: {
    'idle>falling': {
      r1: { span: 0.6, ease: 'out' }, i1: { delay: 0.1, span: 0.6, ease: 'out' }, r2: { delay: 0.2, span: 0.6, ease: 'out' },
      i2: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'falling>idle': { i2: { span: 0.35 }, r1: { delay: 0.2, span: 0.6 }, r2: { delay: 0.3, span: 0.6 }, i1: { delay: 0.25, span: 0.6 } },
  },
  loops: {
    falling: (t) => {
      const fall = (ph) => { const q = (t / 800 + ph) % 1; return { x: -0.37 * 0.7 * q, y: 0.93 * 0.7 * q, opacity: q < 0.15 ? q / 0.15 : q > 0.8 ? (1 - q) / 0.2 : 1 }; };
      return { r1: fall(0), i1: fall(0.5), r2: fall(0.25), i2: fall(0.75) };
    },
  },
}));
