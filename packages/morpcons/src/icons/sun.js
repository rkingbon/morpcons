/** @mc-source  Sun: idle ↔ shining — the rays stretch out from the disc while the whole ring turns an eighth. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const ray = (a, r1, r2) => { const [x1, y1] = polar(12, 12, r1, a); const [x2, y2] = polar(12, 12, r2, a); return line(x1, y1, x2, y2); };
const rays = {};
for (let i = 0; i < 8; i++) {
  const a = i * 45;
  rays[`r${i}`] = { d: ray(a, 7.5, 9), shining: { d: ray(a - 45, 7, 10), rotate: 45 } };
}
const keys = Object.keys(rays);

export default registerMorpCon(defineMorpCon({
  name: 'sun',
  title: 'Sun',
  category: 'sky',
  tier: 'free',
  tags: ['sun', 'sunny', 'day', 'clear', 'weather'],
  states: ['idle', 'shining'],
  duration: 600,
  parts: {
    disc: { d: circle(12, 12, 4), shining: { d: circle(12, 12, 4.5) } },
    ...rays,
  },
  timing: Object.fromEntries(keys.map((k, i) => [k, { delay: i * 0.03, span: 0.75, ease: 'outBack' }])),
  transitions: {
    'idle>shining': { disc: { span: 0.6, pop: 0.08 } },
    'shining>idle': Object.fromEntries(keys.map((k, i) => [k, { delay: i * 0.02, span: 0.8, ease: 'inOut' }])),
  },
  loops: {
    shining: (t) => Object.fromEntries(keys.map((k) => [k, { rotate: t * 0.012 }])),
  },
}));
