/** @mc-source  Spray Bottle: idle → spraying — the trigger squeezes back and a fan of mist dots sprays out of the nozzle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, polar, rect } from '../shapes.js';

const mist = [[-30, 3], [30, 3], [-40, 5.8], [0, 5.8], [40, 5.8]];

export default registerMorpCon(defineMorpCon({
  name: 'spray-bottle',
  title: 'Spray Bottle',
  category: 'household',
  tier: 'paid',
  tags: ['spray', 'bottle', 'cleaner', 'disinfect', 'mist'],
  states: ['idle', 'spraying'],
  duration: 540,
  parts: {
    body: { d: rect(4.5, 11.5, 9, 10, 2) },
    neck: { d: poly([7, 11.5], [7, 8], [11, 8], [11, 11.5]) },
    head: { d: poly([5, 8], [5, 4], [13.5, 4], [14.5, 6]) },
    trigger: { d: line(13, 6.5, 13, 10), origin: [13, 6.5], spraying: { rotate: 18 } },
    ...Object.fromEntries(mist.map(([a, r], i) => {
      const [x, y] = polar(15.2, 5, r, a);
      return [`m${i}`, { d: circle(x, y, 0.5), fill: 1, origin: [15.2, 5], opacity: 0, scale: 0.3, spraying: { opacity: 1, scale: 1 } }];
    })),
  },
  loops: {
    spraying: (t) => Object.fromEntries(mist.map((_, i) => [`m${i}`, { opacity: 0.55 + 0.45 * Math.cos(t / 150 - (i % 2) * 2) }])),
  },
  transitions: {
    'idle>spraying': {
      trigger: { span: 0.3, ease: 'out' },
      ...Object.fromEntries(mist.map((_, i) => [`m${i}`, { delay: 0.2 + (i % 2) * 0.12, span: 0.5, ease: 'out' }])),
    },
    'spraying>idle': { ...Object.fromEntries(mist.map((_, i) => [`m${i}`, { span: 0.4 }])), trigger: { delay: 0.3, span: 0.4, ease: 'outBack' } },
  },
}));
