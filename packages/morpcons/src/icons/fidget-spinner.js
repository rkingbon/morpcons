/** @mc-source  Fidget Spinner: idle ↔ spinning — the three-lobed spinner whirls up to speed while motion arcs trail around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, blob, circle, polar } from '../shapes.js';

const pts = [];
for (let i = 0; i < 3; i++) {
  const a = -90 + i * 120;
  pts.push(polar(12, 12, 8.2, a - 22), polar(12, 12, 8.2, a + 22), polar(12, 12, 4, a + 60));
}
const lobes = [0, 1, 2].map((i) => circle(...polar(12, 12, 5.3, -90 + i * 120), 1.6)).join(' ');
const spin = { spinning: { rotate: 240 } };

export default registerMorpCon(defineMorpCon({
  name: 'fidget-spinner',
  title: 'Fidget Spinner',
  category: 'games',
  tier: 'paid',
  tags: ['fidget', 'spinner', 'toy', 'spin'],
  states: ['idle', 'spinning'],
  duration: 600,
  parts: {
    body: { d: blob(pts), ...spin },
    lobes: { d: lobes, ...spin },
    hub: { d: circle(12, 12, 1.6), fill: 1 },
    arcA: { d: arc(12, 12, 10, -55, -15), draw: 0, spinning: { draw: 1 } },
    arcB: { d: arc(12, 12, 10, 125, 165), draw: 0, spinning: { draw: 1 } },
  },
  timing: { body: { ease: 'in' }, lobes: { ease: 'in' } },
  transitions: {
    'idle>spinning': { arcA: { delay: 0.4, span: 0.6, ease: 'out' }, arcB: { delay: 0.4, span: 0.6, ease: 'out' } },
    'spinning>idle': { arcA: { span: 0.35 }, arcB: { span: 0.35 }, body: { ease: 'out' }, lobes: { ease: 'out' } },
  },
  loops: {
    spinning: (t) => ({ body: { rotate: t * 0.9 }, lobes: { rotate: t * 0.9 } }),
  },
}));
