/** @mc-source  Navigation Rail: collapsed ↔ expanded — the narrow rail of icon dots widens and short labels slide out beside each dot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const ROWS = [8.5, 12, 15.5];
const parts = {
  frame: { d: rect(3, 4, 18, 16, 2) },
  rail: { d: line(9, 4, 9, 20), expanded: { d: line(14.5, 4, 14.5, 20) } },
};
ROWS.forEach((y, i) => {
  parts[`i${i}`] = { d: circle(6, y, 0.9), fill: 1 };
  parts[`l${i}`] = { d: line(8.5, y, 8.5, y), opacity: 0, expanded: { d: line(8.5, y, 11.5 - (i === 1 ? 1 : 0), y), opacity: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'nav-rail',
  title: 'Navigation Rail',
  category: 'layout',
  tier: 'paid',
  tags: ['nav rail', 'navigation', 'side nav', 'collapse', 'menu', 'rail'],
  states: ['collapsed', 'expanded'],
  duration: 620,
  parts,
  timing: {
    rail: { span: 0.55, ease: 'out' },
    ...Object.fromEntries(ROWS.map((_, i) => [`l${i}`, { delay: 0.3 + i * 0.08, span: 0.45, ease: 'out' }])),
  },
  transitions: {
    'expanded>collapsed': {
      ...Object.fromEntries(ROWS.map((_, i) => [`l${i}`, { delay: 0, span: 0.35, ease: 'in' }])),
      rail: { delay: 0.2, span: 0.6 },
    },
  },
}));
