/** @mc-source  Budget: under ↔ over — the spend bar runs past the limit marker, which shakes; easing back, it settles under the cap. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'budget',
  title: 'Budget',
  category: 'money',
  tier: 'paid',
  tags: ['budget', 'spending', 'limit', 'plan', 'expenses'],
  states: ['under', 'over'],
  duration: 600,
  parts: {
    track: { d: rect(2.5, 12, 19, 7.5, 2.5) },
    bar: { d: line(6, 15.75, 10, 15.75), over: { d: line(6, 15.75, 18, 15.75) } },
    // The limit: a flag pin standing on the track.
    limit: { d: poly([15, 12], [15, 3.5], [19.5, 5.5], [15, 7.5]), origin: [15, 12] },
  },
  transitions: {
    'under>over': { bar: { span: 0.6, ease: 'out' }, limit: { delay: 0.45, span: 0.55, wiggle: 9 } },
    'over>under': { bar: { span: 0.6, ease: 'inOut' } },
  },
}));
