/** @mc-source  School Desk: empty ↔ occupied — a book drops onto the desk top and the chair slides in under it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const chairIn = { occupied: { x: -3 } };

export default registerMorpCon(defineMorpCon({
  name: 'school-desk',
  title: 'School Desk',
  category: 'learning',
  tier: 'paid',
  tags: ['desk', 'classroom', 'seat', 'student', 'school'],
  states: ['empty', 'occupied'],
  duration: 560,
  parts: {
    top: { d: line(2, 9, 15, 9) },
    legL: { d: line(4, 9, 4, 21) },
    legR: { d: line(11.5, 9, 11.5, 21) },
    book: { d: rect(4.5, 4.5, 7, 3, 1), origin: [8, 7.5], y: -4, opacity: 0, occupied: { y: 0, opacity: 1 } },
    seat: { d: poly([17, 21], [17, 14], [22, 14]), ...chairIn },
    back: { d: line(22, 8, 22, 21), ...chairIn },
  },
  transitions: {
    'empty>occupied': {
      book: { span: 0.5, ease: 'in' },
      top: { delay: 0.45, span: 0.35, pop: 0.04 },
      seat: { delay: 0.35, span: 0.65, ease: 'outBack' },
      back: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
    'occupied>empty': {
      seat: { span: 0.6 },
      back: { span: 0.6 },
      book: { delay: 0.3, span: 0.7, ease: 'out' },
    },
  },
}));
