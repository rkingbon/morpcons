/** @mc-source  Line Chart: down ↔ up — the falling line bends and climbs. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'chart-line',
  title: 'Line Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['chart', 'line chart', 'analytics', 'trend', 'graph', 'growth', 'decline', 'stats'],
  states: ['down', 'up'],
  duration: 560,
  parts: {
    axis: { d: 'M 3 3 L 3 19 A 2 2 0 0 0 5 21 L 21 21' },
    line: {
      d: poly([7, 7.5], [10.5, 11.5], [14, 10], [19, 16]),
      up: { d: poly([7, 16], [10.5, 12], [14, 13.5], [19, 6.5]) },
    },
  },
  timing: { line: { ease: 'outBack' } },
}));
