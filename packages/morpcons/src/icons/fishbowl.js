/** @mc-source  Fishbowl: empty ↔ occupied — water rises in the bowl and a small fish swims in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

const water = (y, a) => blob([[5.2, y], [8.6, y - a], [12, y], [15.4, y - a], [18.8, y]], { closed: false });
const fish = blob([[15.4, 14.8, 0.6], [12, 12.4], [9.6, 13.6, 0], [6.6, 12, 0], [7.8, 14.8, 0], [6.6, 17.6, 0], [9.6, 16, 0], [12, 17.2]]);

export default registerMorpCon(defineMorpCon({
  name: 'fishbowl',
  title: 'Fishbowl',
  category: 'creatures',
  tier: 'paid',
  tags: ['fishbowl', 'aquarium', 'goldfish', 'pet', 'tank'],
  states: ['empty', 'occupied'],
  duration: 600,
  parts: {
    bowl: { d: blob([[7.4, 4.6, 0], [3.8, 10.2], [5, 16.2], [12, 20], [19, 16.2], [20.2, 10.2], [16.6, 4.6, 0]]) },
    water: { d: water(17.5, 0), opacity: 0, occupied: { d: water(9.8, 0.9), opacity: 1 } },
    fish: { d: fish, fill: 1, origin: [11, 14.8], opacity: 0, x: 5, scale: 0.6, occupied: { opacity: 1, x: 0, scale: 1 } },
  },
  transitions: {
    'empty>occupied': {
      water: { span: 0.6, ease: 'out' },
      fish: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
    'occupied>empty': {
      fish: { span: 0.5, ease: 'in' },
      water: { delay: 0.3, span: 0.6, ease: 'inOut' },
    },
  },
  loops: {
    occupied: (t) => ({ fish: { x: Math.sin(t / 500) * 1.4, y: Math.sin(t / 380) * 0.4 } }),
  },
}));
