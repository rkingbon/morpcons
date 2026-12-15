/** @mc-source  Power Up: idle → charged — the bolt inside the orb fills with a flash and rays pulse out around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar, polygon } from '../shapes.js';

const bolt = polygon([13, 7.5], [9.2, 12.8], [12, 12.8], [11, 16.5], [14.8, 11.2], [12, 11.2]);
const rays = Array.from({ length: 8 }, (_, i) => -90 + i * 45);

export default registerMorpCon(defineMorpCon({
  name: 'power-up',
  title: 'Power Up',
  category: 'games',
  tier: 'paid',
  tags: ['power', 'up', 'boost', 'buff', 'energy', 'bonus'],
  states: ['idle', 'charged'],
  duration: 560,
  parts: {
    orb: { d: circle(12, 12, 6.5) },
    bolt: { d: bolt, origin: [12, 12], charged: { fill: 1 } },
    ...Object.fromEntries(rays.map((a, i) => {
      const [x1, y1] = polar(12, 12, 8.5, a), [x2, y2] = polar(12, 12, 9, a), [x3, y3] = polar(12, 12, 10.5, a);
      return [`r${i}`, { d: line(x1, y1, x2, y2), opacity: 0, charged: { d: line(x1, y1, x3, y3), opacity: 1 } }];
    })),
  },
  loops: {
    charged: (t) => Object.fromEntries(rays.map((_, i) => [`r${i}`, { opacity: 0.6 + 0.4 * Math.cos(t / 200 - (i % 2) * Math.PI) }])),
  },
  transitions: {
    'idle>charged': {
      bolt: { span: 0.4, pop: 0.25 },
      ...Object.fromEntries(rays.map((_, i) => [`r${i}`, { delay: 0.3 + (i % 2) * 0.1, span: 0.5, ease: 'out' }])),
    },
    'charged>idle': { ...Object.fromEntries(rays.map((_, i) => [`r${i}`, { span: 0.4 }])), bolt: { delay: 0.3, span: 0.5 } },
  },
}));
