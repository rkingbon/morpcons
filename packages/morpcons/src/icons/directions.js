/** @mc-source  Directions: left ↔ right — the arrow panel on the signpost flips edge-on and comes round pointing the other way. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

// Arrow panel; mirrored point by point, so the morph squeezes it edge-on like a card flip.
const panel = (s) => polygon([12 - 7 * s, 4], [12 + 5 * s, 4], [12 + 8.5 * s, 7.75], [12 + 5 * s, 11.5], [12 - 7 * s, 11.5]);

export default registerMorpCon(defineMorpCon({
  name: 'directions',
  title: 'Directions',
  category: 'maps',
  tier: 'free',
  tags: ['directions', 'signpost', 'way', 'turn', 'navigate'],
  states: ['left', 'right'],
  duration: 520,
  parts: {
    top: { d: line(12, 2, 12, 4) },
    post: { d: line(12, 11.5, 12, 21) },
    base: { d: line(8.5, 21, 15.5, 21) },
    panel: { d: panel(-1), right: { d: panel(1) } },
  },
  timing: { panel: { ease: 'outBack' } },
}));
