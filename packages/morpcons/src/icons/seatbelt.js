/** @mc-source  Seatbelt: unbuckled ↔ buckled — the strap draws diagonally across the seated figure and clicks into the buckle on the lap. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'seatbelt',
  title: 'Seatbelt',
  category: 'vehicles',
  tier: 'paid',
  tags: ['seatbelt', 'safety', 'buckle', 'seat', 'car'],
  states: ['unbuckled', 'buckled'],
  duration: 600,
  parts: {
    seat: { d: poly([5, 3.5], [5, 18.5], [12, 18.5]) },
    head: { d: circle(10.5, 5, 2) },
    body: { d: poly([9, 9.5], [9, 15], [15.5, 15], [15.5, 21]) },
    belt: { d: line(7, 8.5, 13, 13.5), draw: 0, buckled: { draw: 1 } },
    buckle: { d: rect(12.5, 12.25, 2.5, 1.5, 0.5), origin: [13.75, 13], opacity: 0.4, buckled: { opacity: 1, fill: 1 } },
  },
  transitions: {
    'unbuckled>buckled': { belt: { span: 0.7, ease: 'out' }, buckle: { delay: 0.65, span: 0.35, pop: 0.35 } },
    'buckled>unbuckled': { buckle: { span: 0.3 }, belt: { delay: 0.15, span: 0.7, ease: 'in' } },
  },
}));
