/** @mc-source  Hail: idle ↔ falling — the stones tucked under the cloud drop out and bounce once as they land. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Lucide-style cloud, scaled by s and shifted by (ox, oy)
const cloud = (ox, oy, s) => {
  const P = (x, y) => `${f(ox + x * s)} ${f(oy + y * s)}`, r = (v) => f(v * s);
  return `M ${P(17.5, 19)} L ${P(9, 19)} A ${r(7)} ${r(7)} 0 1 1 ${P(15.71, 10)} L ${P(17.5, 10)} A ${r(4.5)} ${r(4.5)} 0 1 1 ${P(17.5, 19)} Z`;
};
const stone = (x, y) => circle(x, y, 0.9);

export default registerMorpCon(defineMorpCon({
  name: 'hail',
  title: 'Hail',
  category: 'sky',
  tier: 'paid',
  tags: ['hail', 'hailstones', 'ice', 'storm', 'weather'],
  states: ['idle', 'falling'],
  duration: 600,
  parts: {
    cloud: { d: cloud(3, -0.75, 0.75) },
    s1: { d: stone(7.5, 16.5), fill: 1, falling: { d: stone(7, 18.5) } },
    s2: { d: stone(12, 16.5), fill: 1, falling: { d: stone(12, 20.5) } },
    s3: { d: stone(16.5, 16.5), fill: 1, falling: { d: stone(17, 18.5) } },
  },
  transitions: {
    'idle>falling': {
      cloud: { span: 0.4, hop: 0.6 },
      s1: { span: 0.7, ease: 'spring' }, s2: { delay: 0.15, span: 0.75, ease: 'spring' }, s3: { delay: 0.3, span: 0.7, ease: 'spring' },
    },
    'falling>idle': { s1: { span: 0.6 }, s2: { delay: 0.1, span: 0.6 }, s3: { delay: 0.2, span: 0.6 } },
  },
  loops: {
    falling: (t) => {
      const b = (ph) => { const q = (t / 900 + ph) % 1; return { y: -Math.abs(Math.sin(q * Math.PI)) * 1.2 }; };
      return { s1: b(0), s2: b(0.33), s3: b(0.66) };
    },
  },
}));
