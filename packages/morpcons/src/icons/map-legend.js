/** @mc-source  Map Legend: collapsed ↔ expanded — the key box grows upward and its swatch rows slide in one by one. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const ROWS = [8, 12, 16];
const rows = {};
ROWS.forEach((y, i) => {
  const last = i === ROWS.length - 1;
  const hide = last ? {} : { opacity: 0, y: 16 - y };
  const show = { opacity: 1, y: 0 };
  rows[`sw${i}`] = { d: circle(8, y, 1.4), fill: 1, ...hide, expanded: show };
  rows[`tx${i}`] = { d: line(12, y, 17, y), ...hide, expanded: show };
});

export default registerMorpCon(defineMorpCon({
  name: 'map-legend',
  title: 'Map Legend',
  category: 'maps',
  tier: 'paid',
  tags: ['legend', 'key', 'symbols', 'map', 'guide'],
  states: ['collapsed', 'expanded'],
  duration: 560,
  parts: {
    box: { d: rect(3, 11.5, 18, 9.5, 2.5), expanded: { d: rect(3, 3, 18, 18, 2.5) } },
    chevron: { d: 'M 9.5 7.5 L 12 5 L 14.5 7.5', expanded: { opacity: 0, y: 4 } },
    ...rows,
  },
  transitions: {
    'collapsed>expanded': {
      chevron: { span: 0.3 },
      box: { span: 0.6, ease: 'outBack' },
      sw1: { delay: 0.35, span: 0.5, ease: 'out' }, tx1: { delay: 0.35, span: 0.5, ease: 'out' },
      sw0: { delay: 0.5, span: 0.5, ease: 'out' }, tx0: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'expanded>collapsed': {
      sw0: { span: 0.4 }, tx0: { span: 0.4 },
      sw1: { delay: 0.1, span: 0.4 }, tx1: { delay: 0.1, span: 0.4 },
      box: { delay: 0.2, span: 0.6 },
      chevron: { delay: 0.65, span: 0.35, ease: 'outBack' },
    },
  },
}));
