/** @mc-source  Pie Chart: closed ↔ expanded — one slice pulls out of the pie. */
import { defineMorpCon, registerMorpCon } from '../core.js';

export default registerMorpCon(defineMorpCon({
  name: 'pie',
  title: 'Pie Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['pie chart', 'chart', 'analytics', 'share', 'segment', 'stats', 'breakdown', 'expanded'],
  states: ['closed', 'expanded'],
  duration: 480,
  parts: {
    rest: { d: 'M 11 13 L 11 4.5 A 8.5 8.5 0 1 0 19.5 13 Z', origin: [11, 13] },
    slice: {
      d: 'M 11 13 L 19.5 13 A 8.5 8.5 0 0 0 11 4.5 Z',
      origin: [15, 9],
      expanded: { x: 2, y: -2, fill: 1 },
    },
  },
  timing: { slice: { ease: 'outBack' } },
  transitions: {
    'closed>expanded': { slice: { pop: 0.1 }, rest: { delay: 0.2, span: 0.6, pop: 0.03 } },
    'expanded>closed': { slice: { ease: 'inOut' } },
  },
}));
