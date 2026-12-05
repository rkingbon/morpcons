/** @mc-source  Heatwave: normal ↔ hot — the sun climbs and swells while wavy shimmer lines rise up from the ground beneath it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// vertical shimmer from the ground (y 21) up to y top, a = sway
const shimmer = (x, top, a) => {
  const m = (21.5 + top) / 2, q = (21.5 - top) / 6;
  return `M ${f(x)} 21.5 C ${f(x - a)} ${f(21.5 - q)} ${f(x - a)} ${f(m + q)} ${f(x)} ${f(m)} C ${f(x + a)} ${f(m - q)} ${f(x + a)} ${f(top + q)} ${f(x)} ${f(top)}`;
};
const N = { c: [12, 12], r: 3, r1: 5, r2: 6.5 };
const H = { c: [12, 8.8], r: 3.8, r1: 5.6, r2: 6.8 };
const ray = (s, a) => { const [x1, y1] = polar(s.c[0], s.c[1], s.r1, a); const [x2, y2] = polar(s.c[0], s.c[1], s.r2, a); return line(x1, y1, x2, y2); };
const rays = {};
for (let i = 0; i < 8; i++) rays[`r${i}`] = { d: ray(N, i * 45), hot: { d: ray(H, i * 45) } };
const rk = Object.keys(rays);

export default registerMorpCon(defineMorpCon({
  name: 'heatwave',
  title: 'Heatwave',
  category: 'sky',
  tier: 'paid',
  tags: ['heat', 'heatwave', 'hot', 'summer', 'temperature'],
  states: ['normal', 'hot'],
  duration: 650,
  parts: {
    sun: { d: circle(N.c[0], N.c[1], N.r), hot: { d: circle(H.c[0], H.c[1], H.r) } },
    ...rays,
    w1: { d: shimmer(7, 21, 0), draw: 0, hot: { d: shimmer(7, 17.6, 0.9), draw: 1 } },
    w2: { d: shimmer(12, 21, 0), draw: 0, hot: { d: shimmer(12, 18.6, 0.7), draw: 1 } },
    w3: { d: shimmer(17, 21, 0), draw: 0, hot: { d: shimmer(17, 17.6, 0.9), draw: 1 } },
  },
  timing: Object.fromEntries(rk.map((k) => [k, { span: 0.7, ease: 'outBack' }])),
  transitions: {
    'normal>hot': { sun: { span: 0.7, ease: 'outBack' }, w1: { delay: 0.35, span: 0.6, ease: 'out' }, w2: { delay: 0.25, span: 0.6, ease: 'out' }, w3: { delay: 0.4, span: 0.6, ease: 'out' } },
    'hot>normal': { w1: { span: 0.4 }, w2: { span: 0.4 }, w3: { span: 0.4 }, sun: { delay: 0.2, span: 0.8 } },
  },
  loops: {
    hot: (t) => ({ w1: { y: -0.6 * Math.abs(Math.sin(t / 500)) }, w2: { y: -0.6 * Math.abs(Math.sin(t / 500 + 1)) }, w3: { y: -0.6 * Math.abs(Math.sin(t / 500 + 2)) } }),
  },
}));
