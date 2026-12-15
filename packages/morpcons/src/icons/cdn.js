/** @mc-source  CDN: idle ↔ serving — dots fan out from the globe to the edge nodes around it, which light up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const meridian = 'M 12 5.5 C 10.7 7.3 10 9.6 10 12 C 10 14.4 10.7 16.7 12 18.5 C 13.3 16.7 14 14.4 14 12 C 14 9.6 13.3 7.3 12 5.5 Z';
const angles = [-45, 45, 135, 225];
const nodes = {};
const sparks = {};
angles.forEach((a, i) => {
  const [x, y] = polar(12, 12, 10.3, a);
  const [sx, sy] = polar(12, 12, 7, a);
  nodes[`n${i}`] = { d: circle(x, y, 1.2), origin: [x, y], fill: 1, opacity: 0.3, serving: { opacity: 1 } };
  sparks[`s${i}`] = { d: circle(sx, sy, 0.5), fill: 1, opacity: 0, serving: { d: circle(x, y, 0.5) } };
});
const keys = Object.keys(nodes);

export default registerMorpCon(defineMorpCon({
  name: 'cdn',
  title: 'CDN',
  category: 'networks',
  tier: 'paid',
  tags: ['cdn', 'edge', 'content delivery', 'cache', 'global', 'fast'],
  states: ['idle', 'serving'],
  duration: 600,
  parts: {
    globe: { d: circle(12, 12, 6.5) },
    meridian: { d: meridian },
    equator: { d: line(5.5, 12, 18.5, 12) },
    ...sparks,
    ...nodes,
  },
  transitions: {
    'idle>serving': {
      ...Object.fromEntries(keys.map((k, i) => [`s${i}`, { span: 0.6, ease: 'out', flash: 1 }])),
      ...Object.fromEntries(keys.map((k, i) => [k, { delay: 0.45, span: 0.55, ease: 'out', pop: 0.35 }])),
    },
    'serving>idle': Object.fromEntries(keys.map((k) => [k, { span: 0.5 }])),
  },
}));
