/** @mc-source  Mountain: clear ↔ snowcapped — a jagged snow line draws across both peaks, left to right, and the caps fill in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

// Big peak (9, 4.5), saddle (13.5, 12), small peak (16.5, 8), base y = 20.
const outline = polygon([2, 20], [9, 4.5], [13.5, 12], [16.5, 8], [22, 20]);
const onLeft = (y) => 9 - 7 * ((y - 4.5) / 15.5); // left flank of the big peak
const onMid = (y) => 9 + 4.5 * ((y - 4.5) / 7.5); // right flank of the big peak
const onMid2 = (y) => 16.5 - 3 * ((y - 8) / 4); // left flank of the small peak
const onRight = (y) => 16.5 + 5.5 * ((y - 8) / 12); // right flank of the small peak

// Cap = snow line (jagged) closed over the summit, so it can be drawn first and filled after.
const cap1 = polygon([onLeft(9.5), 9.5], [7.9, 10.8], [9.2, 9.3], [10.2, 10.6], [onMid(9.5), 9.5], [9, 4.5]);
const cap2 = polygon([onMid2(10.6), 10.6], [16.2, 11.4], [17.2, 10.3], [onRight(11.2), 11.2], [16.5, 8]);

export default registerMorpCon(defineMorpCon({
  name: 'mountain',
  title: 'Mountain',
  category: 'outdoors',
  tier: 'free',
  tags: ['mountain', 'peak', 'hike', 'landscape', 'alps'],
  states: ['clear', 'snowcapped'],
  duration: 620,
  parts: {
    outline: { d: outline },
    cap1: { d: cap1, draw: 0, snowcapped: { draw: 1, fill: 1 } },
    cap2: { d: cap2, draw: 0, snowcapped: { draw: 1, fill: 1 } },
  },
  transitions: {
    'clear>snowcapped': {
      cap1: { span: 0.55, ease: 'out' },
      cap2: { delay: 0.35, span: 0.55, ease: 'out' },
    },
    'snowcapped>clear': {
      cap2: { span: 0.5, ease: 'in' },
      cap1: { delay: 0.25, span: 0.6, ease: 'in' },
    },
  },
}));
