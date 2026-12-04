/** @mc-source  Sports Bottle: empty ↔ full — the water level rises inside, then the flip cap swings over the spout and snaps shut. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const HINGE = [14.5, 7];

export default registerMorpCon(defineMorpCon({
  name: 'sports-bottle',
  title: 'Sports Bottle',
  category: 'fitness',
  tier: 'paid',
  tags: ['bottle', 'water', 'hydration', 'sport', 'sipper'],
  states: ['empty', 'full'],
  duration: 600,
  parts: {
    water: { d: rect(7, 16.5, 10, 4.5, 2.25), opacity: 0, full: { d: rect(7, 13, 10, 8, 2.5), opacity: 1, fill: 0.25 } },
    body: { d: rect(7, 10, 10, 11, 2.5) },
    cap: { d: rect(8.5, 7, 7, 3, 1) },
    spout: { d: line(12, 6.5, 12, 4.5), full: { opacity: 0 } },
    lid: { d: rect(9.5, 4.5, 5, 2.5, 1), origin: HINGE, rotate: 72, full: { rotate: 0 } },
  },
  transitions: {
    'empty>full': {
      water: { span: 0.65, ease: 'out' },
      spout: { delay: 0.6, span: 0.2 },
      lid: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    'full>empty': {
      lid: { span: 0.45, ease: 'out' },
      spout: { span: 0.2 },
      water: { delay: 0.3, span: 0.7, ease: 'in' },
    },
  },
}));
