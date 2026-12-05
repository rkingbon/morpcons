/** @mc-source  Snowfall: light ↔ heavy — a few small flakes grow into big six-armed ones and the ground line heaps up into a drift. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polar } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// flake: three crossing arms; r = 0 collapses it into a round dot
function flake(cx, cy, r) {
  let d = '';
  for (let i = 0; i < 3; i++) {
    const [x1, y1] = polar(cx, cy, r, -90 + i * 60);
    const [x2, y2] = polar(cx, cy, r, 90 + i * 60);
    d += `M ${f(x1)} ${f(y1)} L ${f(x2)} ${f(y2)} `;
  }
  return d.trim();
}
const ground = (h) => `M 3 20.5 C 7 20.5 8 ${f(20.5 - h)} 12 ${f(20.5 - h)} C 16 ${f(20.5 - h)} 17 20.5 21 20.5`;

export default registerMorpCon(defineMorpCon({
  name: 'snowfall',
  title: 'Snowfall',
  category: 'sky',
  tier: 'free',
  tags: ['snow', 'snowfall', 'winter', 'cold', 'weather'],
  states: ['light', 'heavy'],
  duration: 600,
  parts: {
    f1: { d: flake(7, 6, 1.5), origin: [6.5, 6], heavy: { d: flake(6.5, 6, 2.8), rotate: 30 } },
    f2: { d: flake(16, 9, 1.5), origin: [17, 5.5], heavy: { d: flake(17, 5.5, 2.8), rotate: 30 } },
    f3: { d: flake(10.5, 14.5, 1.5), origin: [12, 11.5], heavy: { d: flake(12, 11.5, 2.5), rotate: 30 } },
    d1: { d: circle(18.5, 12, 0.2), fill: 1, opacity: 0, heavy: { d: circle(18.5, 12, 1), opacity: 1 } },
    ground: { d: ground(0), heavy: { d: ground(2.5) } },
  },
  transitions: {
    'light>heavy': {
      f1: { span: 0.7, ease: 'outBack' }, f2: { delay: 0.1, span: 0.7, ease: 'outBack' }, f3: { delay: 0.2, span: 0.7, ease: 'outBack' },
      d1: { delay: 0.4, span: 0.5, ease: 'out' },
      ground: { delay: 0.3, span: 0.7, ease: 'out' },
    },
    'heavy>light': {
      d1: { span: 0.35 }, ground: { span: 0.6 },
      f1: { delay: 0.15, span: 0.7 }, f2: { delay: 0.2, span: 0.7 }, f3: { delay: 0.3, span: 0.7 },
    },
  },
  loops: {
    light: (t) => {
      const s = (ph) => Math.sin(t / 700 + ph);
      return { f1: { x: 0.8 * s(0), y: 0.5 * s(1.6) }, f2: { x: 0.8 * s(2), y: 0.5 * s(3.6) }, f3: { x: 0.8 * s(4), y: 0.5 * s(5.6) } };
    },
    heavy: (t) => ({ f1: { rotate: t * 0.03 }, f2: { rotate: -t * 0.025 }, f3: { rotate: t * 0.035 } }),
  },
}));
