/** @mc-source  Measuring Cylinder: low ↔ high — the liquid and its meniscus line rise past the tick marks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const level = (y) => polygon([8.5, y], [15.5, y], [15.5, 20.5], [8.5, 20.5]);

export default registerMorpCon(defineMorpCon({
  name: 'graduated-cylinder',
  title: 'Measuring Cylinder',
  category: 'lab',
  tier: 'paid',
  tags: ['cylinder', 'measure', 'volume', 'graduated', 'lab'],
  states: ['low', 'high'],
  duration: 560,
  parts: {
    body: { d: 'M 6 3.5 L 8.5 5 L 8.5 20.5 L 15.5 20.5 L 15.5 3.5' },
    foot: { d: line(5.5, 20.5, 18.5, 20.5) },
    t1: { d: line(15.5, 7.5, 13, 7.5) },
    t2: { d: line(15.5, 11.5, 13, 11.5) },
    t3: { d: line(15.5, 15.5, 13, 15.5) },
    liquid: { d: level(16.5), fill: 0.3, high: { d: level(8.5) } },
  },
  transitions: {
    'low>high': { liquid: { span: 1, ease: 'inOut' } },
    'high>low': { liquid: { span: 1, ease: 'inOut' } },
  },
}));
