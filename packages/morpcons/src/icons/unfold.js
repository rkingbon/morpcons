/** @mc-source  Unfold: folded ↔ unfolded — the two arrows pointing at the center line flip their heads and push outward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'unfold',
  title: 'Unfold',
  category: 'pointers',
  tier: 'paid',
  tags: ['unfold', 'fold', 'expand vertical', 'collapse', 'space', 'arrows'],
  states: ['folded', 'unfolded'],
  duration: 480,
  parts: {
    center: { d: line(4, 12, 20, 12) },
    stemT: { d: line(12, 2.5, 12, 8.5) },
    headT: { d: poly([9, 5.5], [12, 8.5], [15, 5.5]), unfolded: { d: poly([9, 5.5], [12, 2.5], [15, 5.5]) } },
    stemB: { d: line(12, 21.5, 12, 15.5) },
    headB: { d: poly([9, 18.5], [12, 15.5], [15, 18.5]), unfolded: { d: poly([9, 18.5], [12, 21.5], [15, 18.5]) } },
  },
  timing: {
    headT: { ease: 'outBack' }, headB: { ease: 'outBack' },
  },
  transitions: {
    'folded>unfolded': { center: { pop: 0.08, span: 1 } },
  },
}));
