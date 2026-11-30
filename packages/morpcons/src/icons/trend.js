/** @mc-source  Trend: up ↔ down — the zig-zag flips and the arrowhead swings to follow it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'trend',
  title: 'Trend',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['trend', 'trending', 'up', 'down', 'growth', 'decline', 'stocks', 'market'],
  states: ['up', 'down'],
  duration: 520,
  parts: {
    line: {
      d: poly([2.5, 17], [8.5, 11], [13.5, 15.5], [21.5, 7]),
      down: { d: poly([2.5, 7], [8.5, 13], [13.5, 8.5], [21.5, 17]) },
    },
    head: {
      d: poly([15.5, 7], [21.5, 7], [21.5, 13]),
      down: { d: poly([15.5, 17], [21.5, 17], [21.5, 11]) },
    },
  },
  timing: { line: { ease: 'outBack' }, head: { ease: 'outBack', delay: 0.05, span: 0.95 } },
}));
