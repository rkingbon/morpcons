/** @mc-source  Area Chart: low ↔ high — the top edge lifts into higher peaks and the area rises with it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

const area = (a, b, c, d) => polygon([7, 17], [7, a], [11, b], [14.5, c], [19, d], [19, 17]);

export default registerMorpCon(defineMorpCon({
  name: 'chart-area',
  title: 'Area Chart',
  category: 'data-visuals',
  tier: 'free',
  tags: ['area', 'chart', 'graph', 'volume', 'analytics'],
  states: ['low', 'high'],
  duration: 560,
  parts: {
    axis: { d: 'M 3 3 L 3 19 A 2 2 0 0 0 5 21 L 21 21' },
    area: { d: area(14.5, 12, 14, 11), high: { d: area(12, 6.5, 10, 4.5) } },
  },
  transitions: {
    'low>high': { area: { ease: 'outBack' } },
    'high>low': { area: { ease: 'inOut' } },
  },
}));
