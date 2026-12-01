/** @mc-source  Berry Bush: bare ↔ berries — berries pop into the bush in two little clusters. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

// Bush: three round lobes on a flat base.
const bush = blob([
  [3, 19.5, 0], [2.8, 15.5], [4.6, 11.6], [7.6, 10.6, 0.3], [9, 7], [12, 5.2], [15, 7], [16.4, 10.6, 0.3],
  [19.4, 11.6], [21.2, 15.5], [21, 19.5, 0],
]);
// Two clusters of berries (left cluster first, then right).
const berries = [[7.5, 15.2], [10.2, 13.4], [12.5, 9.6], [14.2, 15.6], [17, 14.2]];

export default registerMorpCon(defineMorpCon({
  name: 'bush',
  title: 'Berry Bush',
  category: 'outdoors',
  tier: 'paid',
  tags: ['bush', 'shrub', 'berries', 'garden', 'hedge'],
  states: ['bare', 'berries'],
  duration: 600,
  parts: {
    bush: { d: bush, origin: [12, 19.5] },
    ...Object.fromEntries(berries.map(([x, y], i) => [`r${i}`, {
      d: circle(x, y, 0.9), fill: 1, origin: [x, y], scale: 0, berries: { scale: 1 },
    }])),
  },
  transitions: {
    'bare>berries': {
      bush: { span: 0.35, pop: 0.03 },
      ...Object.fromEntries(berries.map((_, i) => [`r${i}`, { delay: [0.15, 0.25, 0.45, 0.55, 0.65][i], span: 0.35, ease: 'outBack' }])),
    },
    'berries>bare': Object.fromEntries(berries.map((_, i) => [`r${i}`, { delay: i * 0.08, span: 0.5, ease: 'in' }])),
  },
}));
