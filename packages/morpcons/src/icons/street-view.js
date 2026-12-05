/** @mc-source  Street View: idle ↔ dropped — the tilted, lifted figure drops upright onto the road and a ground ring spreads under its feet. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts } from '../shapes.js';

const ring = (rx, ry) => blob(ellipsePts(12, 19.5, rx, ry, 8, 0));

export default registerMorpCon(defineMorpCon({
  name: 'street-view',
  title: 'Street View',
  category: 'maps',
  tier: 'paid',
  tags: ['street', 'view', 'figure', 'panorama', 'explore'],
  states: ['idle', 'dropped'],
  duration: 560,
  parts: {
    ring: { d: ring(3, 1), origin: [12, 19.5], opacity: 0, dropped: { d: ring(7.5, 2), opacity: 1 } },
    head: { d: circle(12, 4.6, 2.6) },
    body: { d: 'M 9.75 19.5 L 9.75 15.5 L 7.5 15.5 L 7.5 13 C 7.5 10.5 9.5 9 12 9 C 14.5 9 16.5 10.5 16.5 13 L 16.5 15.5 L 14.25 15.5 L 14.25 19.5' },
  },
  transitions: {
    'idle>dropped': {
      head: { hop: 1.5 }, body: { hop: 1.5 },
      ring: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'dropped>idle': {
      ring: { span: 0.4 },
    },
  },
}));
