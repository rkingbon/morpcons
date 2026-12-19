/** @mc-source  Tabs: first ↔ second — the open edge under the active tab slides across as the panel content swaps. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'tabs',
  title: 'Tabs',
  category: 'layout',
  tier: 'free',
  tags: ['tabs', 'tab bar', 'switch', 'navigation', 'sections', 'views'],
  states: ['first', 'second'],
  duration: 460,
  parts: {
    frame: { d: rect(3, 4, 18, 16, 2) },
    divider: { d: line(12, 4, 12, 9.5) },
    edge: { d: line(12, 9.5, 21, 9.5), second: { d: line(3, 9.5, 12, 9.5) } },
    content: {
      d: 'M 7 13.5 L 17 13.5 M 7 16.5 L 12 16.5',
      second: { d: 'M 7 13.5 L 13 13.5 M 7 16.5 L 17 16.5' },
    },
  },
  timing: { edge: { span: 0.8, ease: 'inOut' }, content: { delay: 0.2, span: 0.8, ease: 'out' } },
}));
