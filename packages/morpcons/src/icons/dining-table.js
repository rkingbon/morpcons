/** @mc-source  Table Reservation: free ↔ reserved — a little reserved card drops onto the table top and stands up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'dining-table',
  title: 'Table Reservation',
  category: 'food',
  tier: 'paid',
  tags: ['table', 'reservation', 'booking', 'restaurant', 'dining'],
  states: ['free', 'reserved'],
  duration: 560,
  parts: {
    top: { d: rect(2.5, 11.5, 19, 3.5, 1.75) },
    legL: { d: line(5.5, 15, 5.5, 21) },
    legR: { d: line(18.5, 15, 18.5, 21) },
    card: { d: polygon([9, 10], [10.5, 3.5], [13.5, 3.5], [15, 10]), origin: [12, 10.5], y: -5, rotate: -25, opacity: 0, reserved: { y: 0, rotate: 0, opacity: 1 } },
  },
  transitions: {
    'free>reserved': {
      card: { span: 0.65, ease: 'spring' },
    },
    'reserved>free': {
      card: { delay: 0.1, span: 0.6, ease: 'in' },
    },
  },
}));
