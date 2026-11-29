/** @mc-source  Expand all ↔ Collapse all — two chevrons flip one after the other. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'chevrons',
  title: 'Expand / Collapse All',
  category: 'navigation',
  tier: 'paid',
  tags: ['chevrons', 'double chevron', 'expand', 'collapse', 'accordion', 'show more', 'show less'],
  states: ['collapsed', 'expanded'],
  duration: 460,
  parts: {
    top: { d: poly([7, 6], [12, 11], [17, 6]), expanded: { d: poly([7, 11], [12, 6], [17, 11]) } },
    bottom: { d: poly([7, 13], [12, 18], [17, 13]), expanded: { d: poly([7, 18], [12, 13], [17, 18]) } },
  },
  transitions: {
    'collapsed>expanded': { top: { span: 0.7, ease: 'outBack' }, bottom: { delay: 0.18, span: 0.82, ease: 'outBack' } },
    'expanded>collapsed': { bottom: { span: 0.7, ease: 'outBack' }, top: { delay: 0.18, span: 0.82, ease: 'outBack' } },
  },
}));
