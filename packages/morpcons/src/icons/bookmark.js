/** @mc-source  Bookmark → Saved */
import { defineMorpCon, registerMorpCon } from '../core.js';

export default registerMorpCon(defineMorpCon({
  name: 'bookmark',
  title: 'Bookmark',
  category: 'documents',
  tier: 'paid',
  tags: ['bookmark', 'save', 'saved', 'favorite', 'read later', 'flag'],
  states: ['idle', 'saved'],
  duration: 440,
  parts: {
    mark: {
      d: 'M 6 20.5 L 6 5 A 2 2 0 0 1 8 3 L 16 3 A 2 2 0 0 1 18 5 L 18 20.5 L 12 16.5 Z',
      origin: [12, 3],
      saved: { fill: 1 },
    },
  },
  transitions: { 'idle>saved': { mark: { pop: 0.14, hop: 1.2, ease: 'out' } } },
}));
