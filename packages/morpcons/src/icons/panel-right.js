/** @mc-source  Right panel open ↔ closed — the divider slides out and the chevron flips. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'panel-right',
  title: 'Right Panel',
  category: 'navigation',
  tier: 'paid',
  tags: ['panel', 'right panel', 'sidebar', 'inspector', 'drawer', 'layout', 'collapse', 'expand'],
  states: ['open', 'closed'],
  duration: 440,
  parts: {
    frame: { d: rect(3, 4, 18, 16, 2.5) },
    divider: { d: line(14.5, 4, 14.5, 20), closed: { d: line(17, 4, 17, 20) } },
    chevron: { d: poly([8, 9], [11, 12], [8, 15]), closed: { d: poly([11.5, 9], [8.5, 12], [11.5, 15]) } },
  },
  timing: { chevron: { delay: 0.1, span: 0.9, ease: 'outBack' } },
}));
