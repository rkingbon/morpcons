/** @mc-source  World Tour: idle ↔ flying — a dashed flight trail unrolls behind the plane and it circles the globe. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, polar } from '../shapes.js';

const R = 8.5;
// Plane parked at the top of the orbit, pointing clockwise (right).
const [px, py] = polar(12, 12, R, -90);
const plane = `M ${px + 1.8} ${py} L ${px - 1.4} ${py - 1.5} L ${px - 0.6} ${py} L ${px - 1.4} ${py + 1.5} Z`;
// Dashed trail behind the plane: three short arcs.
const trail = [[-200, -180], [-170, -150], [-140, -115]].map(([a, b]) => arc(12, 12, R, a, b)).join(' ');
const orbit = { origin: [12, 12] };

export default registerMorpCon(defineMorpCon({
  name: 'world-tour',
  title: 'World Tour',
  category: 'trips',
  tier: 'paid',
  tags: ['world', 'tour', 'trip', 'travel', 'global'],
  states: ['idle', 'flying'],
  duration: 600,
  parts: {
    globe: { d: circle(12, 12, 4.5) },
    meridian: { d: 'M 12 7.5 C 10 9.5 10 14.5 12 16.5 C 14 14.5 14 9.5 12 7.5' },
    equator: { d: line(7.5, 12, 16.5, 12) },
    trail: { d: trail, ...orbit, draw: 0, flying: { draw: 1 } },
    plane: { d: plane, fill: 1, ...orbit },
  },
  loops: {
    flying: (t) => {
      const r = { rotate: (t * 0.12) % 360 };
      return { plane: r, trail: r };
    },
  },
  transitions: {
    'idle>flying': { trail: { span: 0.7, ease: 'out' }, plane: { span: 0.6, hop: 1 } },
    'flying>idle': { trail: { span: 0.5 } },
  },
}));
