/** @mc-source  Sofa: empty ↔ seated — a person settles onto the couch, cutting in front of the backrest, and the seat cushion dips under them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const seat = (dip) => `M 3 18 L 3 12 A 2 2 0 0 1 7 12 L 7 14 C 10 ${14 + dip} 14 ${14 + dip} 17 14 L 17 12 A 2 2 0 0 1 21 12 L 21 18 Z`;
const front = { mask: 'gap' };

export default registerMorpCon(defineMorpCon({
  name: 'sofa',
  title: 'Sofa',
  category: 'household',
  tier: 'free',
  tags: ['sofa', 'couch', 'living-room', 'furniture', 'lounge'],
  states: ['empty', 'seated'],
  duration: 560,
  parts: {
    gap: { role: 'mask', d: 'M 9 14 C 9 10.6 15 10.6 15 14 M 10 5.5 A 2 2 0 0 1 14 5.5 A 2 2 0 0 1 10 5.5', fill: 1, maskWidth: 2.4, opacity: 0, y: -3, seated: { opacity: 1, y: 0 } },
    back: { d: 'M 5 10 L 5 10 A 2 2 0 0 1 7 8 L 17 8 A 2 2 0 0 1 19 10 L 19 10', ...front },
    seat: { d: seat(0), seated: { d: seat(0.8) } },
    legL: { d: line(5, 18, 5, 20) },
    legR: { d: line(19, 18, 19, 20) },
    head: { d: circle(12, 5.5, 2), opacity: 0, y: -3, seated: { opacity: 1, y: 0 } },
    body: { d: 'M 9 14.4 C 9 10.6 15 10.6 15 14.4', opacity: 0, y: -3, seated: { opacity: 1, y: 0 } },
  },
  transitions: {
    'empty>seated': {
      gap: { span: 0.7, ease: 'outBack' },
      head: { span: 0.7, ease: 'outBack' },
      body: { span: 0.7, ease: 'outBack' },
      seat: { delay: 0.45, span: 0.55, ease: 'spring' },
    },
    'seated>empty': {
      seat: { span: 0.5 },
      gap: { delay: 0.1, span: 0.7, ease: 'in' },
      head: { delay: 0.1, span: 0.7, ease: 'in' },
      body: { delay: 0.1, span: 0.7, ease: 'in' },
    },
  },
}));
