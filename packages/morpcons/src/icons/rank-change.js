/** @mc-source  Rank Change: up → same → down — the triangle flattens into a dash, then folds over into a down triangle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

// apex, right corner, left corner
const tri = (apex, base, w = 6) => polygon([12, apex], [12 + w, base], [12 - w, base]);

export default registerMorpCon(defineMorpCon({
  name: 'rank-change',
  title: 'Rank Change',
  category: 'pointers',
  tier: 'paid',
  tags: ['rank', 'leaderboard', 'position', 'change', 'up down', 'delta'],
  states: ['up', 'same', 'down'],
  duration: 440,
  parts: {
    mark: {
      d: tri(7, 16.5),
      same: { d: tri(12, 12, 6.5) },
      down: { d: tri(17, 7.5) },
    },
  },
  timing: { mark: { ease: 'outBack' } },
}));
