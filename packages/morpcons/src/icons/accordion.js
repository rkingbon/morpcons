/** @mc-source  Accordion: collapsed ↔ expanded — the middle section opens downward to reveal two lines and its chevron flips. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const bar = (y) => rect(3, y, 13.5, 3, 1.5);
const chev = (y, up) => (up ? poly([18, y + 0.9], [19.75, y - 0.9], [21.5, y + 0.9]) : poly([18, y - 0.9], [19.75, y + 0.9], [21.5, y - 0.9]));

export default registerMorpCon(defineMorpCon({
  name: 'accordion',
  title: 'Accordion',
  category: 'layout',
  tier: 'free',
  tags: ['accordion', 'collapse', 'expand', 'faq', 'sections', 'disclosure'],
  states: ['collapsed', 'expanded'],
  duration: 520,
  parts: {
    top: { d: bar(4), expanded: { d: bar(3) } },
    mid: { d: bar(10.5), expanded: { d: bar(8.5) } },
    chev: { d: chev(12, false), expanded: { d: chev(10, true) } },
    body: {
      d: 'M 5 12 L 14.5 12 M 5 12 L 11 12',
      opacity: 0,
      expanded: { d: 'M 5 14 L 14.5 14 M 5 17 L 11 17', opacity: 1 },
    },
    bottom: { d: bar(17), expanded: { d: bar(19) } },
  },
  timing: { chev: { span: 0.8, ease: 'outBack' }, body: { delay: 0.15, span: 0.85, ease: 'out' } },
}));
