/** @mc-source  Distribution Hub: idle → routing — parcels (dots) stream from the centre node out along each spoke to the outer nodes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const A = [-90, -18, 54, 126, 198];

export default registerMorpCon(defineMorpCon({
  name: 'distribution-hub',
  title: 'Distribution Hub',
  category: 'shipping',
  tier: 'paid',
  tags: ['hub', 'network', 'spokes', 'logistics', 'distribution'],
  states: ['idle', 'routing'],
  duration: 600,
  parts: {
    hub: { d: circle(12, 12, 2.6), routing: { fill: 1 } },
    ...Object.fromEntries(A.map((a, i) => [`s${i}`, { d: line(...polar(12, 12, 4.4, a), ...polar(12, 12, 6.6, a)) }])),
    ...Object.fromEntries(A.map((a, i) => [`n${i}`, { d: circle(...polar(12, 12, 8.6, a), 1.6) }])),
    ...Object.fromEntries(A.map((a, i) => [`p${i}`, { d: circle(...polar(12, 12, 5.5, a), 0.8), fill: 1, opacity: 0 }])),
  },
  loops: {
    routing: (t) => Object.fromEntries(A.map((a, i) => {
      const q = (t / 700 + i * 0.13) % 1;
      const [dx, dy] = polar(0, 0, (q - 0.5) * 4.5, a);
      return [`p${i}`, { x: dx, y: dy, opacity: Math.sin(q * Math.PI) }];
    })),
  },
  transitions: {
    'idle>routing': { hub: { span: 0.4, pop: 0.2 }, ...Object.fromEntries(A.map((_, i) => [`n${i}`, { delay: 0.3 + i * 0.07, span: 0.3, pop: 0.25 }])) },
    'routing>idle': { hub: { span: 0.4 } },
  },
}));
