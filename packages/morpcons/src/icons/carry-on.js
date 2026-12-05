/** @mc-source  Carry On: fits ↔ too-big — the bag swells up out of the sizer frame and the frame shakes it off. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'carry-on',
  title: 'Carry On',
  category: 'trips',
  tier: 'paid',
  tags: ['carry', 'on', 'cabin', 'bag', 'size', 'luggage'],
  states: ['fits', 'too-big'],
  duration: 600,
  parts: {
    frame: { d: poly([4.5, 10], [4.5, 21], [19.5, 21], [19.5, 10]) },
    bag: { d: rect(8, 12.5, 8, 6.5, 1.5), 'too-big': { d: rect(7, 5.5, 10, 13.5, 2) } },
    handle: { d: poly([10.5, 12.5], [10.5, 10.5], [13.5, 10.5], [13.5, 12.5]), 'too-big': { d: poly([10.5, 5.5], [10.5, 3], [13.5, 3], [13.5, 5.5]) } },
  },
  transitions: {
    'fits>too-big': {
      bag: { span: 0.65, ease: 'outBack' }, handle: { span: 0.65, ease: 'outBack' },
      frame: { delay: 0.55, span: 0.45, shake: 1.2 },
    },
    'too-big>fits': { bag: { span: 0.7, ease: 'inOut' }, handle: { span: 0.7, ease: 'inOut' } },
  },
}));
