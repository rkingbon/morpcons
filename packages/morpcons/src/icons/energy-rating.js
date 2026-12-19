/** @mc-source  Energy Rating: low ↔ high — the arrow pointer slides up the stepped grade bars to the top grade. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const Y = [4.5, 9.5, 14.5, 19.5];
const tag = polygon([14.5, 19.5], [16.8, 17.3], [21, 17.3], [21, 21.7], [16.8, 21.7]);

export default registerMorpCon(defineMorpCon({
  name: 'energy-rating',
  title: 'Energy Rating',
  category: 'ecology',
  tier: 'paid',
  tags: ['energy', 'rating', 'label', 'efficiency', 'grade'],
  states: ['low', 'high'],
  duration: 640,
  parts: {
    bars: { d: Y.map((y, i) => line(3, y, 6 + i * 2, y)).join(' ') },
    tag: { d: tag, high: { y: Y[0] - Y[3], fill: 1 } },
  },
  timing: { tag: { span: 1, ease: 'outBack' } },
}));
