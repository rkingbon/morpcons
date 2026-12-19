/** @mc-source  Review: idle ↔ written — the text lines draw into the speech bubble and the corner star pops and fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const S = [18.5, 5.8];
const star = polygon(...Array.from({ length: 10 }, (_, i) => {
  const a = ((-90 + i * 36) * Math.PI) / 180, k = i % 2 ? 1.7 : 3.8;
  return [S[0] + k * Math.cos(a), S[1] + k * Math.sin(a)];
}));
const BUBBLE = 'M 20 15 A 2 2 0 0 1 18 17 L 7.5 17 L 3 21 L 3 6 A 2 2 0 0 1 5 4 L 18 4 A 2 2 0 0 1 20 6 Z';

export default registerMorpCon(defineMorpCon({
  name: 'review',
  title: 'Review',
  category: 'community',
  tier: 'free',
  tags: ['review', 'feedback', 'testimonial', 'rating', 'comment', 'opinion'],
  states: ['idle', 'written'],
  duration: 680,
  parts: {
    m: { role: 'mask', d: star, fill: 1, maskWidth: 2.6 },
    bubble: { d: BUBBLE, mask: 'm' },
    l1: { d: line(7, 9.5, 13, 9.5), draw: 0, written: { draw: 1 } },
    l2: { d: line(7, 13, 15.5, 13), draw: 0, written: { draw: 1 } },
    star: { d: star, origin: S, written: { fill: 1 } },
  },
  transitions: {
    'idle>written': {
      l1: { span: 0.45, ease: 'out' }, l2: { delay: 0.2, span: 0.45, ease: 'out' },
      star: { delay: 0.5, span: 0.5, pop: 0.3 },
    },
    'written>idle': { star: { span: 0.4 }, l2: { delay: 0.1, span: 0.45 }, l1: { delay: 0.3, span: 0.45 } },
  },
}));
