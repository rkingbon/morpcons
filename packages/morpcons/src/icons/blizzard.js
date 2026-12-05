/** @mc-source  Blizzard: calm ↔ blowing — the falling flakes get swept sideways and tilt as two wind gusts streak across. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polar } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const flake = (cx, cy, r, rot = 0) => {
  let d = '';
  for (let i = 0; i < 3; i++) {
    const [x1, y1] = polar(cx, cy, r, -90 + rot + i * 60);
    const [x2, y2] = polar(cx, cy, r, 90 + rot + i * 60);
    d += `M ${f(x1)} ${f(y1)} L ${f(x2)} ${f(y2)} `;
  }
  return d.trim();
};
// gust: straight run from x0 to x1, then a curl (same template in both states)
const gust = (x0, y, x1, r, ex, ey, sweep) => `M ${x0} ${y} L ${x1} ${y} A ${r} ${r} 0 1 ${sweep} ${ex} ${ey}`;

export default registerMorpCon(defineMorpCon({
  name: 'blizzard',
  title: 'Blizzard',
  category: 'sky',
  tier: 'paid',
  tags: ['blizzard', 'snowstorm', 'wind', 'winter', 'storm'],
  states: ['calm', 'blowing'],
  duration: 650,
  parts: {
    f1: { d: flake(7, 6.5, 2.6), blowing: { d: flake(5.5, 4.5, 2.3, 30) } },
    f2: { d: flake(17, 8.5, 2.6), blowing: { d: flake(19, 4.8, 2.3, 30) } },
    f3: { d: flake(11.5, 16, 2.6), blowing: { d: flake(18.5, 19.5, 2.3, 30) } },
    g1: { d: gust(3, 10, 3, 2, 1.8, 6.4, 0), draw: 0, blowing: { d: gust(3, 10, 13, 2, 11.8, 6.4, 0), draw: 1 } },
    g2: { d: gust(3, 15, 3, 2, 1.8, 18.6, 1), draw: 0, blowing: { d: gust(3, 15, 10.5, 2, 9.3, 18.6, 1), draw: 1 } },
  },
  transitions: {
    'calm>blowing': {
      g1: { span: 0.7, ease: 'out' }, g2: { delay: 0.12, span: 0.7, ease: 'out' },
      f1: { delay: 0.15, span: 0.8, ease: 'outBack' }, f2: { delay: 0.25, span: 0.75, ease: 'outBack' }, f3: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
    'blowing>calm': { g1: { span: 0.5 }, g2: { span: 0.5 }, f1: { delay: 0.2, span: 0.8 }, f2: { delay: 0.25, span: 0.75 }, f3: { delay: 0.3, span: 0.7 } },
  },
  loops: {
    blowing: (t) => {
      const s = (ph) => Math.sin(t / 500 + ph);
      return { f1: { x: 0.7 * s(0) }, f2: { x: 0.7 * s(2) }, f3: { x: 0.7 * s(4) }, g1: { x: 0.5 * s(1) }, g2: { x: 0.5 * s(3) } };
    },
  },
}));
