/** @mc-source  Bottom panel open ↔ closed — the divider slides down and the chevron flips. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'panel-bottom',
  title: 'Bottom Panel',
  category: 'navigation',
  tier: 'paid',
  tags: ['panel', 'bottom panel', 'terminal', 'console', 'drawer', 'layout', 'collapse', 'expand'],
  states: ['open', 'closed'],
  duration: 440,
  parts: {
    frame: { d: rect(3, 4, 18, 16, 2.5) },
    divider: { d: line(3, 14, 21, 14), closed: { d: line(3, 16.5, 21, 16.5) } },
    chevron: { d: poly([9, 7.5], [12, 10.5], [15, 7.5]), closed: { d: poly([9, 11.5], [12, 8.5], [15, 11.5]) } },
  },
  timing: { chevron: { delay: 0.1, span: 0.9, ease: 'outBack' } },
}));
