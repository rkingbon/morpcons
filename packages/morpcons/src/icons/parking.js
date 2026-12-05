/** @mc-source  Parking: free ↔ occupied — a top-down car glides up into the empty bay below the P sign. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const P = 'M 10.5 9.5 L 10.5 2.5 L 13 2.5 C 14.2 2.5 15.2 3.5 15.2 4.7 C 15.2 5.9 14.2 6.9 13 6.9 L 10.5 6.9';

export default registerMorpCon(defineMorpCon({
  name: 'parking',
  title: 'Parking',
  category: 'vehicles',
  tier: 'free',
  tags: ['parking', 'lot', 'space', 'spot', 'garage'],
  states: ['free', 'occupied'],
  duration: 600,
  parts: {
    p: { d: P },
    bay: { d: poly([4.5, 12.5], [4.5, 21.5], [19.5, 21.5], [19.5, 12.5]) },
    car: { d: rect(9, 12, 6, 7.5, 2), y: 5, opacity: 0, occupied: { y: 0, opacity: 1 } },
    shield: { d: line(9, 15, 15, 15), y: 5, opacity: 0, occupied: { y: 0, opacity: 1 } },
  },
  transitions: {
    'free>occupied': { car: { ease: 'out', span: 0.9 }, shield: { ease: 'out', span: 0.9 } },
    'occupied>free': { car: { ease: 'in', span: 0.8 }, shield: { ease: 'in', span: 0.8 } },
  },
}));
