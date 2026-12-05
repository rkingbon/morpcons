/** @mc-source  Navigation Arrow: idle ↔ following — the arrowhead swings round to the heading, fills, and breathes while following. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'navigation-arrow',
  title: 'Navigation Arrow',
  category: 'maps',
  tier: 'free',
  tags: ['navigation', 'gps', 'heading', 'arrow', 'follow'],
  states: ['idle', 'following'],
  duration: 560,
  parts: {
    arrow: {
      d: polygon([12, 2.5], [19.5, 20.5], [12, 16.5], [4.5, 20.5]),
      rotate: 45,
      following: { rotate: 0, fill: 1 },
    },
  },
  loops: {
    following: (t) => ({ arrow: { scale: 1 - 0.05 * (0.5 - 0.5 * Math.cos(t / 320)) } }),
  },
  transitions: {
    'idle>following': { arrow: { ease: 'spring' } },
    'following>idle': { arrow: { ease: 'outBack' } },
  },
}));
