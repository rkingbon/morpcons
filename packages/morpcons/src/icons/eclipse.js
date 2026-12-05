/** @mc-source  Eclipse: none ↔ total — a dark disc glides over the sun until only a glowing ring of rays is left around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const rays = {};
for (let i = 0; i < 8; i++) {
  const a = i * 45;
  const r = (r1, r2) => { const [x1, y1] = polar(12, 12, r1, a); const [x2, y2] = polar(12, 12, r2, a); return line(x1, y1, x2, y2); };
  rays[`r${i}`] = { d: r(7, 9), total: { d: r(6.8, 9.6) } };
}
const rk = Object.keys(rays);

export default registerMorpCon(defineMorpCon({
  name: 'eclipse',
  title: 'Eclipse',
  category: 'sky',
  tier: 'paid',
  tags: ['eclipse', 'solar', 'sun', 'moon', 'astronomy'],
  states: ['none', 'total'],
  duration: 650,
  parts: {
    sun: { d: circle(12, 12, 4.5) },
    disc: { d: circle(12, 12, 4.5), fill: 1, x: -7, opacity: 0, total: { x: 0, opacity: 1 } },
    ...rays,
  },
  transitions: {
    'none>total': {
      disc: { span: 0.75, ease: 'out' },
      ...Object.fromEntries(rk.map((k, i) => [k, { delay: 0.55 + i * 0.02, span: 0.3, ease: 'outBack' }])),
    },
    'total>none': { disc: { span: 0.7, ease: 'in' }, ...Object.fromEntries(rk.map((k) => [k, { span: 0.5 }])) },
  },
  loops: {
    total: (t) => Object.fromEntries(rk.map((k, i) => [k, { opacity: 0.8 + 0.2 * Math.cos(t / 280 + i * 0.8) }])),
  },
}));
