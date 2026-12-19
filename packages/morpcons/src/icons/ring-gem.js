/** @mc-source  Jewelry: idle ↔ sparkling — the gem on the ring glints with a little pop and three sparkle lines flash around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, polygon } from '../shapes.js';

const G = [12, 7.5];
const ray = { draw: 0, opacity: 0, sparkling: { draw: 1, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'ring-gem',
  title: 'Jewelry',
  category: 'retail',
  tier: 'paid',
  tags: ['jewelry', 'ring', 'diamond', 'engagement', 'luxury'],
  states: ['idle', 'sparkling'],
  duration: 680,
  parts: {
    band: { d: circle(12, 16, 5.5) },
    gem: { d: polygon([9.5, 5], [14.5, 5], [16.5, 7.4], [12, 10.5], [7.5, 7.4]), origin: G },
    girdle: { d: poly([7.5, 7.4], [16.5, 7.4]), origin: G },
    rayL: { d: line(5, 5, 3.2, 3.6), ...ray },
    rayT: { d: line(12, 3, 12, 1.8), ...ray },
    rayR: { d: line(19, 5, 20.8, 3.6), ...ray },
  },
  transitions: {
    'idle>sparkling': {
      gem: { span: 0.55, pop: 0.18, wiggle: 6 }, girdle: { span: 0.55, pop: 0.18, wiggle: 6 },
      rayL: { delay: 0.3, span: 0.45, ease: 'out' }, rayT: { delay: 0.4, span: 0.45, ease: 'out' }, rayR: { delay: 0.5, span: 0.45, ease: 'out' },
    },
    'sparkling>idle': { rayL: { span: 0.4 }, rayT: { span: 0.4 }, rayR: { span: 0.4 } },
  },
}));
