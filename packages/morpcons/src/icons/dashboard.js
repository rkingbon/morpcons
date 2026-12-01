/** @mc-source  Dashboard: idle ↔ live — the tiles come alive in turn: a mini bar rises, a ring fills and a line ticks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'dashboard',
  title: 'Dashboard',
  category: 'data-visuals',
  tier: 'free',
  tags: ['dashboard', 'overview', 'analytics', 'widgets', 'admin'],
  states: ['idle', 'live'],
  duration: 620,
  parts: {
    tileA: { d: rect(3, 3, 8, 11, 2) },
    tileB: { d: rect(13, 3, 8, 6, 2) },
    tileC: { d: rect(13, 11, 8, 10, 2) },
    tileD: { d: rect(3, 16, 8, 5, 2) },
    bar: { d: line(7, 10.5, 7, 10.5), opacity: 0, live: { d: line(7, 10.5, 7, 6.5), opacity: 1 } },
    tick: { d: line(15.5, 6, 18.5, 6), draw: 0, live: { draw: 1 } },
    ring: { d: circle(17, 16, 1.5), draw: 0, live: { draw: 1 } },
  },
  transitions: {
    'idle>live': {
      bar: { span: 0.45, ease: 'outBack' },
      tileA: { span: 0.45, pop: 0.06 },
      tick: { delay: 0.25, span: 0.4, ease: 'out' },
      tileB: { delay: 0.25, span: 0.4, pop: 0.06 },
      ring: { delay: 0.5, span: 0.5, ease: 'out' },
      tileC: { delay: 0.5, span: 0.5, pop: 0.06 },
    },
    'live>idle': {
      ring: { span: 0.5 },
      tick: { delay: 0.2, span: 0.4 },
      bar: { delay: 0.4, span: 0.6 },
    },
  },
}));
