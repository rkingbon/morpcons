/** @mc-source  Water Tower: empty ↔ full — the water level rises inside the tank on its stilted legs. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon, rect } from '../shapes.js';

// Water inside the tank (tank inner edge 7..17 × 7.5..12.5); grows up from the floor.
const water = (top) => rect(8.5, top, 7, 11.5 - top, 0.5);

export default registerMorpCon(defineMorpCon({
  name: 'water-tower',
  title: 'Water Tower',
  category: 'architecture',
  tier: 'paid',
  tags: ['water', 'tower', 'tank', 'supply', 'utility'],
  states: ['empty', 'full'],
  duration: 650,
  parts: {
    roof: { d: polygon([5.5, 6.5], [12, 2.5], [18.5, 6.5]) },
    tank: { d: rect(6, 6.5, 12, 7, 1) },
    legs: { d: 'M 7.5 13.5 L 5.5 21 M 16.5 13.5 L 18.5 21 M 6.6 17 L 17.4 17' },
    water: { d: water(11.5), fill: 1, opacity: 0, full: { d: water(9), opacity: 1 } },
  },
  transitions: {
    'empty>full': { water: { ease: 'out' } },
    'full>empty': { water: { ease: 'in' } },
  },
}));
