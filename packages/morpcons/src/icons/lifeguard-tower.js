/** @mc-source  Lifeguard Tower: idle ↔ alert — the flag runs up the pole beside the stilted hut, fills and flutters. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'lifeguard-tower',
  title: 'Lifeguard Tower',
  category: 'trips',
  tier: 'paid',
  tags: ['lifeguard', 'tower', 'beach', 'safety', 'swim'],
  states: ['idle', 'alert'],
  duration: 600,
  parts: {
    roof: { d: polygon([3, 8.5], [9.5, 5], [16, 8.5]) },
    cabin: { d: poly([4.5, 8.5], [4.5, 13], [14.5, 13], [14.5, 8.5]) },
    legL: { d: line(6.5, 13, 4.5, 21) },
    legR: { d: line(12.5, 13, 14.5, 21) },
    brace: { d: line(5.5, 17, 13.5, 17) },
    pole: { d: line(18.5, 21, 18.5, 3) },
    flag: { d: polygon([18.5, 3.5], [21.5, 5], [18.5, 6.5]), origin: [18.5, 5], y: 8, alert: { y: 0, fill: 1 } },
  },
  loops: {
    alert: (t) => ({ flag: { rotate: 8 * Math.sin(t / 140) } }),
  },
  transitions: {
    'idle>alert': { flag: { span: 0.8, ease: 'out', wiggle: 10 } },
    'alert>idle': { flag: { span: 0.7, ease: 'inOut' } },
  },
}));
