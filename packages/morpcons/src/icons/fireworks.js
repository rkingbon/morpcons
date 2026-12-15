/** @mc-source  Fireworks: idle ↔ bursting — the rocket shoots up leaving a dashed trail and bursts into a ring of rays that twinkle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar } from '../shapes.js';

const C = [12, 8];
const ANG = [0, 45, 90, 135, 180, 225, 270, 315];
const rays = Object.fromEntries(ANG.map((a, i) => {
  const [x0, y0] = polar(C[0], C[1], 2.2, a - 90);
  const [x1, y1] = polar(C[0], C[1], i % 2 ? 4.6 : 5.5, a - 90);
  return [`r${i}`, { d: line(x0, y0, x1, y1), origin: C, scale: 0, opacity: 0, bursting: { scale: 1, opacity: 1 } }];
}));
const launch = { bursting: { y: -6, opacity: 0 } };
const each = (tm) => Object.fromEntries(ANG.map((_, i) => [`r${i}`, tm]));

export default registerMorpCon(defineMorpCon({
  name: 'fireworks',
  title: 'Fireworks',
  category: 'trips',
  tier: 'paid',
  tags: ['fireworks', 'celebration', 'festival', 'new', 'year'],
  states: ['idle', 'bursting'],
  duration: 700,
  parts: {
    rocket: { d: 'M 12 10.5 L 14 13.5 L 14 17.5 L 10 17.5 L 10 13.5 Z', ...launch },
    stick: { d: line(12, 17.5, 12, 21.5), ...launch },
    trail: { d: 'M 12 21.5 L 12 20 M 12 18 L 12 16.5 M 12 14.5 L 12 13.5', draw: 0, bursting: { draw: 1, opacity: 0.5 } },
    ...rays,
  },
  loops: {
    bursting: (t) => Object.fromEntries(ANG.map((_, i) => [`r${i}`, { scale: 1 + 0.06 * Math.sin(t / 160 + i), opacity: 0.7 + 0.3 * Math.cos(t / 140 + i * 1.7) }])),
  },
  transitions: {
    'idle>bursting': {
      rocket: { span: 0.45, ease: 'in' }, stick: { span: 0.45, ease: 'in' },
      trail: { span: 0.45, ease: 'in' },
      ...each({ delay: 0.45, span: 0.55, ease: 'outBack' }),
    },
    'bursting>idle': {
      ...each({ span: 0.4 }),
      trail: { span: 0.4 },
      rocket: { delay: 0.4, span: 0.6, ease: 'outBack' }, stick: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
  },
}));
