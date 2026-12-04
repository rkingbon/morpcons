/** @mc-source  Glass of Water: empty ↔ full — the water line rises in the tumbler and ripples as it settles. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

// Water surface at height y, kept 2px clear of the tapered walls.
const wave = (y, a) => {
  const t = (y - 3) / 18;
  const x0 = 5 + 1.5 * t + 2.25;
  const x1 = 19 - 1.5 * t - 2.25;
  const w = x1 - x0;
  return blob([[x0, y], [x0 + w / 4, y - a], [x0 + w / 2, y], [x0 + (3 * w) / 4, y + a], [x1, y]], { closed: false });
};

export default registerMorpCon(defineMorpCon({
  name: 'water-glass',
  title: 'Glass of Water',
  category: 'food',
  tier: 'free',
  tags: ['water', 'glass', 'hydrate', 'drink', 'refill'],
  states: ['empty', 'full'],
  duration: 620,
  parts: {
    glass: { d: 'M 5 3 L 19 3 L 17.5 21 L 6.5 21 Z' },
    water: { d: wave(17.5, 0), draw: 0, full: { d: wave(9, 1), draw: 1 } },
  },
  transitions: {
    'empty>full': { water: { span: 1, ease: 'spring' } },
    'full>empty': { water: { span: 0.7, ease: 'in' } },
  },
}));
