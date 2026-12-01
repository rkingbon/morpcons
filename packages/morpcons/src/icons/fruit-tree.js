/** @mc-source  Fruit Tree: bare ↔ fruiting — round fruits pop into the canopy one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

// Same lobed canopy as the Tree icon, so the two sit together as a family.
const crown = [
  [9.6, 15.5, 0.6], [6.2, 14.6], [4.6, 11.8], [5.6, 8.6, 0.3], [6.6, 5.4], [9.6, 3.6], [12, 4.2, 0.3],
  [14.4, 3.6], [17.4, 5.4], [18.4, 8.6, 0.3], [19.4, 11.8], [17.8, 14.6], [14.4, 15.5, 0.6],
];
const fruits = [[8.8, 9.6], [12, 7.4], [15.2, 9.6], [12, 12.2]];

export default registerMorpCon(defineMorpCon({
  name: 'fruit-tree',
  title: 'Fruit Tree',
  category: 'outdoors',
  tier: 'paid',
  tags: ['fruit', 'tree', 'orchard', 'harvest', 'apple'],
  states: ['bare', 'fruiting'],
  duration: 600,
  parts: {
    crown: { d: blob(crown), origin: [12, 21] },
    trunk: { d: line(12, 15.5, 12, 21.5) },
    ...Object.fromEntries(fruits.map(([x, y], i) => [`f${i}`, {
      d: circle(x, y, 0.9), fill: 1, origin: [x, y], scale: 0, fruiting: { scale: 1 },
    }])),
  },
  transitions: {
    'bare>fruiting': {
      crown: { span: 0.4, pop: 0.04 },
      ...Object.fromEntries(fruits.map((_, i) => [`f${i}`, { delay: 0.12 + i * 0.16, span: 0.4, ease: 'outBack' }])),
    },
    'fruiting>bare': Object.fromEntries(fruits.map((_, i) => [`f${i}`, { delay: (3 - i) * 0.1, span: 0.5, ease: 'in' }])),
  },
}));
