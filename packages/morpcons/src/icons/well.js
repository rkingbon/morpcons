/** @mc-source  Well: idle ↔ drawing — the crank turns and the bucket rises up out of the shaft on its rope. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const bucket = (top) => polygon([10, top], [14, top], [13.5, top + 3], [10.5, top + 3]);

export default registerMorpCon(defineMorpCon({
  name: 'well',
  title: 'Well',
  category: 'architecture',
  tier: 'paid',
  tags: ['well', 'water', 'village', 'rural', 'bucket'],
  states: ['idle', 'drawing'],
  duration: 650,
  parts: {
    shaft: { role: 'mask', d: 'M 2 15.5 L 22 15.5 L 22 22 L 2 22 Z', fill: 1 },
    roof: { d: polygon([4, 6.5], [12, 2.5], [20, 6.5]) },
    posts: { d: 'M 6 6.5 L 6 15.5 M 18 6.5 L 18 15.5' },
    axle: { d: line(6, 8.5, 18, 8.5) },
    crank: { d: 'M 18 8.5 L 20.5 8.5 L 20.5 10.5', origin: [18, 8.5], drawing: { rotate: 360 } },
    rope: { d: line(12, 8.5, 12, 16.5), drawing: { d: line(12, 8.5, 12, 10.5) } },
    bucket: { d: bucket(16.5), mask: 'shaft', drawing: { d: bucket(10.5) } },
    wall: { d: 'M 4.5 15.5 L 19.5 15.5 L 18.5 21 L 5.5 21 Z' },
  },
  timing: {
    crank: { ease: 'inOut' },
    rope: { ease: 'inOut' },
    bucket: { ease: 'inOut' },
  },
}));
