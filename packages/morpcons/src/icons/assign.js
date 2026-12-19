/** @mc-source  Assign: unassigned ↔ assigned — the arrow slides in to point at the person, whose head fills in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const shaft = (x) => line(22, 11, x, 11);
const tip = (x) => poly([x + 3, 8], [x, 11], [x + 3, 14]);

export default registerMorpCon(defineMorpCon({
  name: 'assign',
  title: 'Assign',
  category: 'people',
  tier: 'paid',
  tags: ['assign', 'assignee', 'delegate', 'owner', 'task', 'responsible'],
  states: ['unassigned', 'assigned'],
  duration: 600,
  parts: {
    head: { d: circle(9, 7, 4), origin: [9, 7], assigned: { fill: 1 } },
    body: { d: 'M 2 21 L 2 19 A 4 4 0 0 1 6 15 L 12 15 A 4 4 0 0 1 16 19 L 16 21' },
    shaft: { d: shaft(17.5), assigned: { d: shaft(15) } },
    tip: { d: tip(17.5), assigned: { d: tip(15) } },
  },
  timing: {
    shaft: { span: 0.6, ease: 'outBack' },
    tip: { span: 0.6, ease: 'outBack' },
    head: { delay: 0.4, span: 0.6, pop: 0.15 },
  },
  transitions: { 'assigned>unassigned': { head: { delay: 0, span: 0.5 } } },
}));
