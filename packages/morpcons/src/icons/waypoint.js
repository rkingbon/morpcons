/** @mc-source  Waypoint: idle ↔ reached — the centre dot gives way, the diamond fills and a check is cut out of it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, polygon } from '../shapes.js';

const check = poly([8.2, 12.2], [11, 15], [15.8, 9.6]);

export default registerMorpCon(defineMorpCon({
  name: 'waypoint',
  title: 'Waypoint',
  category: 'maps',
  tier: 'free',
  tags: ['waypoint', 'stop', 'marker', 'checkpoint', 'route'],
  states: ['idle', 'reached'],
  duration: 520,
  parts: {
    cut: { role: 'mask', d: check, maskWidth: 1, draw: 0, reached: { draw: 1 } },
    diamond: { d: polygon([12, 2.5], [21.5, 12], [12, 21.5], [2.5, 12]), mask: 'cut', reached: { fill: 1 } },
    dot: { d: circle(12, 12, 1.5), fill: 1, reached: { scale: 0, opacity: 0 } },
  },
  transitions: {
    'idle>reached': { dot: { span: 0.35 }, diamond: { delay: 0.1, span: 0.6, pop: 0.12, ease: 'out' }, cut: { delay: 0.45, span: 0.55, ease: 'out' } },
    'reached>idle': { cut: { span: 0.4 }, diamond: { span: 0.6 }, dot: { delay: 0.5, span: 0.5, ease: 'outBack' } },
  },
}));
