/** @mc-source  Package: closed ↔ open — the top flaps swing open, one up and back, one out over the side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polygon } from '../shapes.js';

// Isometric box. Top face: back (12,7), right (20,11), front (12,15), left (4,11).
// The two flaps meet along a seam from (16,9) to (8,13).
export default registerMorpCon(defineMorpCon({
  name: 'package',
  title: 'Package',
  category: 'shipping',
  tier: 'paid',
  tags: ['package', 'box', 'parcel', 'shipping', 'unbox', 'order', 'open', 'delivery'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    outline: { d: polygon([12, 7], [20, 11], [20, 18], [12, 22], [4, 18], [4, 11]) },
    edges: { d: poly([4, 11], [12, 15], [20, 11]) },
    corner: { d: line(12, 15, 12, 22) },
    back: {
      d: polygon([4, 11], [12, 7], [16, 9], [8, 13]),
      open: { d: polygon([4, 11], [12, 7], [11, 2.5], [3, 6.5]) },
    },
    front: {
      d: polygon([12, 15], [20, 11], [16, 9], [8, 13]),
      open: { d: polygon([12, 15], [20, 11], [21.5, 14.5], [13.5, 18.5]) },
    },
  },
  timing: { back: { ease: 'outBack' }, front: { ease: 'outBack', delay: 0.15, span: 0.85 } },
  transitions: {
    'open>closed': { front: { ease: 'inOut', delay: 0, span: 0.65 }, back: { ease: 'inOut', delay: 0.3, span: 0.7 }, outline: { delay: 0.85, span: 0.15, pop: 0.03 } },
  },
}));
