/** @mc-source  Brightness: low ↔ high — the core swells and dot-like rays stretch into long beams. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const rays = {};
for (let i = 0; i < 8; i++) {
  const a = i * 45;
  const [x1, y1] = polar(12, 12, 7.2, a);
  const [x2, y2] = polar(12, 12, 7.4, a);
  const [x3, y3] = polar(12, 12, 7, a);
  const [x4, y4] = polar(12, 12, 9.8, a);
  rays[`r${i}`] = { d: line(x1, y1, x2, y2), high: { d: line(x3, y3, x4, y4) } };
}

export default registerMorpCon(defineMorpCon({
  name: 'brightness',
  title: 'Brightness',
  category: 'hardware',
  tier: 'paid',
  tags: ['brightness', 'sun', 'display', 'screen', 'dim', 'bright', 'low', 'high'],
  states: ['low', 'high'],
  duration: 520,
  parts: {
    core: { d: circle(12, 12, 3), high: { d: circle(12, 12, 4.2) } },
    ...rays,
  },
  timing: {
    core: { ease: 'outBack' },
    ...Object.fromEntries(Object.keys(rays).map((k, i) => [k, { delay: 0.1 + i * 0.04, span: 0.6, ease: 'outBack' }])),
  },
  transitions: {
    'high>low': {
      core: { ease: 'inOut' },
      ...Object.fromEntries(Object.keys(rays).map((k, i) => [k, { delay: i * 0.03, span: 0.6, ease: 'inOut' }])),
    },
  },
}));
