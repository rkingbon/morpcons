/** @mc-source  Like (thumbs up) — the hand hops and fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const hand =
  'M 15 5.9 L 14 10 L 19.8 10 A 2 2 0 0 1 21.7 12.6 L 19.4 20.6 A 2 2 0 0 1 17.5 22 L 4 22 A 2 2 0 0 1 2 20 L 2 12 A 2 2 0 0 1 4 10 L 6.8 10 A 2 2 0 0 0 8.5 8.9 L 12 2 A 3.1 3.1 0 0 1 15 5.9 Z';

export default registerMorpCon(defineMorpCon({
  name: 'thumbs',
  title: 'Thumbs Up',
  category: 'community',
  tier: 'paid',
  tags: ['thumbs up', 'like', 'approve', 'upvote', 'agree', 'liked', 'good'],
  states: ['idle', 'liked'],
  duration: 520,
  parts: {
    // keeps the cuff separate from the hand once it fills
    cut: { role: 'mask', d: line(8.6, 11.4, 8.6, 20.4), maskWidth: 0.6, opacity: 0, liked: { opacity: 1 } },
    hand: { d: hand, origin: [7, 22], mask: 'cut', liked: { fill: 1 } },
    cuff: { d: line(7, 10, 7, 22), origin: [7, 22] },
  },
  transitions: {
    'idle>liked': {
      hand: { hop: 2.5, wiggle: -8, pop: 0.06, ease: 'out' },
      cuff: { hop: 2.5, wiggle: -8, pop: 0.06, ease: 'out' },
    },
    'liked>idle': { hand: { span: 0.6 } },
  },
}));
