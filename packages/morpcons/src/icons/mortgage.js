/** @mc-source  Mortgage: idle ↔ approved — the percent sign's dots drop away and its slash bends into a check inside the house. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'mortgage',
  title: 'Mortgage',
  category: 'money',
  tier: 'paid',
  tags: ['mortgage', 'home loan', 'property', 'rate', 'housing'],
  states: ['idle', 'approved'],
  revert: { approved: 1800 },
  duration: 560,
  parts: {
    roof: { d: poly([2.5, 11], [12, 3], [21.5, 11]), origin: [12, 21] },
    walls: { d: poly([5, 9], [5, 21], [19, 21], [19, 9]), origin: [12, 21] },
    slash: { d: poly([14.5, 10.5], [12, 14.25], [9.5, 18]), approved: { d: poly([8.5, 15], [11, 17.5], [15.5, 12.5]) } },
    dotA: { d: circle(9.7, 11.3, 1.2), fill: 1, origin: [9.7, 11.3], approved: { scale: 0, opacity: 0 } },
    dotB: { d: circle(14.3, 17.2, 1.2), fill: 1, origin: [14.3, 17.2], approved: { scale: 0, opacity: 0 } },
  },
  transitions: {
    'idle>approved': { dotA: { span: 0.3 }, dotB: { span: 0.3 }, slash: { delay: 0.15, span: 0.7, ease: 'outBack' }, roof: { delay: 0.6, span: 0.4, hop: 1 }, walls: { delay: 0.6, span: 0.4, pop: 0.03 } },
    'approved>idle': { slash: { span: 0.6 }, dotA: { delay: 0.45, span: 0.55, ease: 'outBack' }, dotB: { delay: 0.5, span: 0.5, ease: 'outBack' } },
  },
}));
