/** @mc-source  Thunder: idle ↔ rumbling — the cloud shudders and curved sound arcs ripple out beneath it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const cloud = (ox, oy, s) => {
  const P = (x, y) => `${f(ox + x * s)} ${f(oy + y * s)}`, r = (v) => f(v * s);
  return `M ${P(17.5, 19)} L ${P(9, 19)} A ${r(7)} ${r(7)} 0 1 1 ${P(15.71, 10)} L ${P(17.5, 10)} A ${r(4.5)} ${r(4.5)} 0 1 1 ${P(17.5, 19)} Z`;
};
const C = [12, 2];
const ripple = (r, span) => arc(C[0], C[1], r, 90 - span, 90 + span);

export default registerMorpCon(defineMorpCon({
  name: 'thunder',
  title: 'Thunder',
  category: 'sky',
  tier: 'paid',
  tags: ['thunder', 'storm', 'rumble', 'cloud', 'weather'],
  states: ['idle', 'rumbling'],
  duration: 600,
  parts: {
    cloud: { d: cloud(1.2, 1.8, 0.9), origin: [12, 9], rumbling: { d: cloud(2.4, -1.5, 0.8) } },
    r1: { d: ripple(12, 8), draw: 0, opacity: 0, rumbling: { d: ripple(14, 20), draw: 1, opacity: 1 } },
    r2: { d: ripple(16, 8), draw: 0, opacity: 0, rumbling: { d: ripple(17.8, 18), draw: 1, opacity: 1 } },
  },
  transitions: {
    'idle>rumbling': { cloud: { span: 0.9, shake: 1.2 }, r1: { delay: 0.25, span: 0.6, ease: 'out' }, r2: { delay: 0.4, span: 0.6, ease: 'out' } },
    'rumbling>idle': { r1: { span: 0.4 }, r2: { span: 0.4 }, cloud: { delay: 0.2, span: 0.8 } },
  },
  loops: {
    rumbling: (t) => {
      const w = (ph) => { const q = (t / 900 + ph) % 1; return { opacity: 1 - 0.7 * q, y: q * 0.8 }; };
      return { cloud: { x: 0.35 * Math.sin(t / 45) * Math.max(0, Math.sin(t / 600)) }, r1: w(0), r2: w(0.5) };
    },
  },
}));
