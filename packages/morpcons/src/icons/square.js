/** @mc-source  Square: upright ↔ turned — the square swings 45° on its centre into a diamond orientation and settles with a small overshoot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'square',
  title: 'Square',
  category: 'geometry',
  tier: 'free',
  tags: ['square', 'box', 'shape', 'quad', 'block'],
  states: ['upright', 'turned'],
  duration: 600,
  parts: {
    box: { d: rect(5, 5, 14, 14, 2), origin: [12, 12], turned: { d: rect(5.5, 5.5, 13, 13, 1.6), rotate: 45 } },
  },
  timing: {
    box: { span: 1, ease: 'outBack' },
  },
}));
