/** @mc-source  Sidebar open ↔ closed */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'sidebar',
  title: 'Sidebar',
  category: 'navigation',
  tier: 'paid',
  tags: ['sidebar', 'panel', 'drawer', 'layout', 'collapse', 'expand'],
  states: ['open', 'closed'],
  duration: 440,
  parts: {
    frame: { d: rect(3, 4, 18, 16, 2.5) },
    divider: { d: line(9.5, 4, 9.5, 20), closed: { d: line(7, 4, 7, 20) } },
    chevron: { d: poly([16, 15], [13, 12], [16, 9]), closed: { d: poly([12.5, 9], [15.5, 12], [12.5, 15]) } },
  },
  timing: { chevron: { delay: 0.1, span: 0.9, ease: 'outBack' } },
}));
