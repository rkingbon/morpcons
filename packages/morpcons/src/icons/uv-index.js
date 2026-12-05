/** @mc-source  UV Index: low ↔ high — the sun's rays lengthen while the bar meter beside it climbs bar by bar. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const C = [8, 9.5];
const rays = {};
for (let i = 0; i < 8; i++) {
  const a = i * 45;
  const r = (r1, r2) => { const [x1, y1] = polar(C[0], C[1], r1, a); const [x2, y2] = polar(C[0], C[1], r2, a); return line(x1, y1, x2, y2); };
  rays[`r${i}`] = { d: r(5, 5.6), high: { d: r(5, 7.2) } };
}
const rk = Object.keys(rays);
const bar = (x, top) => line(x, 21, x, top);

export default registerMorpCon(defineMorpCon({
  name: 'uv-index',
  title: 'UV Index',
  category: 'sky',
  tier: 'paid',
  tags: ['uv', 'ultraviolet', 'sunburn', 'index', 'sun'],
  states: ['low', 'high'],
  duration: 620,
  parts: {
    sun: { d: circle(C[0], C[1], 3) },
    ...rays,
    b1: { d: bar(14, 18) },
    b2: { d: bar(17.5, 13), draw: 0.25, high: { draw: 1 } },
    b3: { d: bar(21, 8), draw: 0.15, high: { draw: 1 } },
  },
  timing: Object.fromEntries(rk.map((k, i) => [k, { delay: i * 0.03, span: 0.7, ease: 'outBack' }])),
  transitions: {
    'low>high': { b2: { delay: 0.25, span: 0.5, ease: 'out' }, b3: { delay: 0.45, span: 0.55, ease: 'out' } },
    'high>low': { b3: { span: 0.5 }, b2: { delay: 0.15, span: 0.5 } },
  },
}));
