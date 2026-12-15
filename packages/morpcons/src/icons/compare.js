/** @mc-source  Less / Greater: less ↔ greater — the wide chevron sign rotates around to open the other way. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'compare',
  title: 'Less / Greater',
  category: 'math',
  tier: 'paid',
  tags: ['less than', 'greater than', 'compare', 'inequality', 'sign'],
  states: ['less', 'greater'],
  duration: 560,
  parts: {
    sign: { d: poly([18, 5.5], [6, 12], [18, 18.5]), origin: [12, 12], greater: { rotate: 180 } },
  },
  timing: { sign: { ease: 'outBack' } },
}));
