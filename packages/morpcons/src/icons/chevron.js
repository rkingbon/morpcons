/** @mc-source  Expand ↔ Collapse — the chevron flattens and folds the other way. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'chevron',
  title: 'Expand / Collapse',
  category: 'navigation',
  tier: 'free',
  tags: ['chevron', 'expand', 'collapse', 'accordion', 'dropdown', 'caret', 'arrow'],
  states: ['collapsed', 'expanded'],
  duration: 340,
  parts: {
    chevron: { d: poly([6, 9], [12, 15], [18, 9]), expanded: { d: poly([6, 15], [12, 9], [18, 15]) } },
  },
}));
