/** @mc-source  Cherries: idle ↔ picked — the pair swings on its stems and the right cherry lifts away on its stem. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const joint = [13, 4];
const pick = { origin: joint, picked: { x: 2, y: -1.5, rotate: 10 } };

export default registerMorpCon(defineMorpCon({
  name: 'cherry',
  title: 'Cherries',
  category: 'food',
  tier: 'paid',
  tags: ['cherry', 'fruit', 'berry', 'sweet', 'summer'],
  states: ['idle', 'picked'],
  duration: 620,
  parts: {
    leaf: { d: blob([[13, 4, 0], [16, 2.4], [19.5, 3.2, 0], [16.4, 5.4]]) },
    stemL: { d: blob([[7, 14.5], [8.6, 9], [13, 4]], { closed: false }), origin: joint },
    cherryL: { d: circle(7, 17.5, 3.2), origin: joint },
    stemR: { d: blob([[16.5, 13.5], [15.6, 8.5], [13, 4]], { closed: false }), ...pick },
    cherryR: { d: circle(16.5, 16.5, 3.2), ...pick },
  },
  transitions: {
    'idle>picked': {
      stemL: { span: 1, wiggle: 8 },
      cherryL: { span: 1, wiggle: 8 },
      stemR: { delay: 0.1, span: 0.9, ease: 'outBack' },
      cherryR: { delay: 0.1, span: 0.9, ease: 'outBack' },
    },
    'picked>idle': {
      stemR: { span: 0.8, ease: 'out' },
      cherryR: { span: 0.8, ease: 'out' },
      stemL: { delay: 0.3, span: 0.7, wiggle: 6 },
      cherryL: { delay: 0.3, span: 0.7, wiggle: 6 },
    },
  },
}));
