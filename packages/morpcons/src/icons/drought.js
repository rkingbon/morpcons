/** @mc-source  Drought: normal ↔ dry — the sun's rays stretch out hot while crack lines spread down through the ground beneath it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, polar } from '../shapes.js';

const C = [12, 8];
const ray = (r1, r2, a) => { const [x1, y1] = polar(C[0], C[1], r1, a); const [x2, y2] = polar(C[0], C[1], r2, a); return line(x1, y1, x2, y2); };
const rays = {};
[180, 225, 270, 315, 0].forEach((a, i) => { rays[`r${i}`] = { d: ray(4.8, 5.6, a), dry: { d: ray(4.8, 6.4, a) } }; });
const rk = Object.keys(rays);
const cracks = {
  c1: poly([6, 15.5], [7.2, 17.5], [5.6, 19.3], [6.6, 21.5]),
  c2: poly([12.5, 15.5], [11.4, 18], [13.2, 19.6], [12.2, 21.5]),
  c3: poly([18, 15.5], [19.2, 17.8], [17.6, 20]),
};

export default registerMorpCon(defineMorpCon({
  name: 'drought',
  title: 'Drought',
  category: 'sky',
  tier: 'paid',
  tags: ['drought', 'dry', 'arid', 'heat', 'climate'],
  states: ['normal', 'dry'],
  duration: 700,
  parts: {
    sun: { d: circle(C[0], C[1], 3) },
    ...rays,
    ground: { d: line(2, 15.5, 22, 15.5) },
    ...Object.fromEntries(Object.entries(cracks).map(([k, d]) => [k, { d, draw: 0, dry: { draw: 1 } }])),
  },
  timing: Object.fromEntries(rk.map((k) => [k, { span: 0.6, ease: 'outBack' }])),
  transitions: {
    'normal>dry': { c2: { delay: 0.25, span: 0.6, ease: 'out' }, c1: { delay: 0.4, span: 0.6, ease: 'out' }, c3: { delay: 0.4, span: 0.55, ease: 'out' } },
    'dry>normal': { c1: { span: 0.45 }, c2: { span: 0.45 }, c3: { span: 0.45 } },
  },
  loops: {
    dry: (t) => Object.fromEntries(rk.map((k, i) => [k, { opacity: 0.7 + 0.3 * Math.cos(t / 280 - i * 0.9) }])),
  },
}));
