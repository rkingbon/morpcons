/** @mc-source  Chevron Circle: collapsed ↔ expanded — the chevron turns half a circle inside its ring, from down to up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'chevron-circle',
  title: 'Chevron Circle',
  category: 'pointers',
  tier: 'paid',
  tags: ['chevron', 'circle', 'expand', 'collapse', 'toggle', 'more'],
  states: ['collapsed', 'expanded'],
  duration: 460,
  parts: {
    ring: { d: circle(12, 12, 9) },
    chevron: { d: poly([8, 10], [12, 14], [16, 10]), expanded: { rotate: 180 } },
  },
  timing: { chevron: { ease: 'outBack' } },
}));
